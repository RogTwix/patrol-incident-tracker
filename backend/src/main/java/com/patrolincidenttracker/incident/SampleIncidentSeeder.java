package com.patrolincidenttracker.incident;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@Profile("!prod")
public class SampleIncidentSeeder implements CommandLineRunner {

    private final IncidentRepository repository;

    public SampleIncidentSeeder(IncidentRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) {
        if (repository.count() > 0) {
            return;
        }

        Incident gatePatrol = new Incident();
        gatePatrol.setTitle("Unsecured east access gate");
        gatePatrol.setDescription("East access gate was found open during the perimeter patrol.");
        gatePatrol.setLocation("East access gate");
        gatePatrol.setPriority(IncidentPriority.MEDIUM);
        gatePatrol.setStatus(IncidentStatus.OPEN);

        Incident lightingIssue = new Incident();
        lightingIssue.setTitle("Damaged parking lot light");
        lightingIssue.setDescription("A damaged light fixture was reported near the north parking area.");
        lightingIssue.setLocation("North parking area");
        lightingIssue.setPriority(IncidentPriority.LOW);
        lightingIssue.setStatus(IncidentStatus.IN_PROGRESS);

        Incident medicalResponse = new Incident();
        medicalResponse.setTitle("Medical assistance requested");
        medicalResponse.setDescription("Patrol staff assisted a visitor and contacted onsite medical personnel.");
        medicalResponse.setLocation("Main lobby");
        medicalResponse.setPriority(IncidentPriority.HIGH);
        medicalResponse.setStatus(IncidentStatus.RESOLVED);

        repository.saveAll(List.of(gatePatrol, lightingIssue, medicalResponse));
    }
}