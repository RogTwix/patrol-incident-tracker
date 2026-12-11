import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Incident, IncidentPriority, IncidentStatus, StatusFilter } from './incident.model';
import { IncidentApiService } from './incident-api.service';

@Component({
  imports: [DatePipe, FormsModule],
  selector: 'app-root',
  styleUrl: './dispatch-dashboard.css',
  templateUrl: './dispatch-dashboard.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App implements OnInit {
  private readonly api = inject(IncidentApiService);

  protected readonly incidents = signal<Incident[]>([]);
  protected readonly filteredIncidents = computed(() => {
    const filter = this.statusFilter();
    const items = this.incidents();
    return filter === 'ALL' ? items : items.filter((incident) => incident.status === filter);
  });
  protected readonly statusFilter = signal<StatusFilter>('ALL');
  protected readonly isLoading = signal(true);
  protected readonly isSubmitting = signal(false);
  protected readonly busyIncidentId = signal<number | null>(null);
  protected readonly errorMessage = signal('');
  protected readonly notice = signal('');
  protected readonly openCount = computed(
    () => this.incidents().filter((incident) => incident.status === 'OPEN').length,
  );
  protected readonly activeCount = computed(
    () => this.incidents().filter((incident) => incident.status !== 'RESOLVED').length,
  );
  protected readonly highPriorityCount = computed(
    () => this.incidents().filter((incident) => incident.priority === 'HIGH').length,
  );

  protected newIncident: {
    title: string;
    description: string;
    location: string;
    priority: IncidentPriority;
  } = {
    title: '',
    description: '',
    location: '',
    priority: 'MEDIUM',
  };

  ngOnInit(): void {
    this.loadIncidents();
  }

  protected loadIncidents(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');
    this.api.getAll().subscribe({
      next: (incidents) => {
        this.incidents.set(
          [...incidents].sort((left, right) => Date.parse(right.createdAt) - Date.parse(left.createdAt)),
        );
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('Could not reach the incident API. Start the backend and try again.');
        this.isLoading.set(false);
      },
    });
  }

  protected setStatusFilter(value: string): void {
    this.statusFilter.set(value as StatusFilter);
  }

  protected createIncident(form: NgForm): void {
    if (form.invalid || this.isSubmitting()) {
      return;
    }

    this.isSubmitting.set(true);
    this.errorMessage.set('');
    this.notice.set('');
    this.api
      .create({
        ...this.newIncident,
        title: this.newIncident.title.trim(),
        status: 'OPEN',
      })
      .subscribe({
        next: (incident) => {
          this.incidents.update((items) => [incident, ...items]);
          this.notice.set('Incident added to the register.');
          this.isSubmitting.set(false);
          form.resetForm({ title: '', description: '', location: '', priority: 'MEDIUM' });
        },
        error: () => {
          this.errorMessage.set('Incident could not be saved. Check the API connection and try again.');
          this.isSubmitting.set(false);
        },
      });
  }

  protected advanceStatus(incident: Incident): void {
    const status: IncidentStatus = incident.status === 'OPEN' ? 'IN_PROGRESS' : 'RESOLVED';
    this.busyIncidentId.set(incident.id);
    this.errorMessage.set('');
    this.api.update(incident.id, { ...incident, status }).subscribe({
      next: (updated) => {
        this.incidents.update((items) =>
          items.map((item) => (item.id === updated.id ? updated : item)),
        );
        this.busyIncidentId.set(null);
      },
      error: () => {
        this.errorMessage.set('Status could not be updated. Check the API connection and try again.');
        this.busyIncidentId.set(null);
      },
    });
  }

  protected deleteIncident(incident: Incident): void {
    if (!window.confirm(`Delete "${incident.title}"?`)) {
      return;
    }

    this.busyIncidentId.set(incident.id);
    this.errorMessage.set('');
    this.api.delete(incident.id).subscribe({
      next: () => {
        this.incidents.update((items) => items.filter((item) => item.id !== incident.id));
        this.busyIncidentId.set(null);
      },
      error: () => {
        this.errorMessage.set('Incident could not be deleted. Check the API connection and try again.');
        this.busyIncidentId.set(null);
      },
    });
  }

  protected statusActionLabel(status: IncidentStatus): string {
    return status === 'OPEN' ? 'Start response' : 'Resolve';
  }

  protected statusClass(status: IncidentStatus): string {
    return `status-${status.toLowerCase().replace('_', '-')}`;
  }

  protected priorityClass(priority: IncidentPriority): string {
    return `priority-${priority.toLowerCase()}`;
  }
}
