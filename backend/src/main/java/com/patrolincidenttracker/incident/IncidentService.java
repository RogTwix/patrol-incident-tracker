package com.patrolincidenttracker.incident;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class IncidentService {

    private final IncidentRepository repository;

    public IncidentService(IncidentRepository repository) {
        this.repository = repository;
    }

    public List<Incident> findAll(IncidentStatus status) {
        return status == null ? repository.findAll() : repository.findAllByStatus(status);
    }

    public Incident findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Incident not found"));
    }

    public Incident create(IncidentRequest request) {
        Incident incident = new Incident();
        applyRequest(incident, request);
        return repository.save(incident);
    }

    public Incident update(Long id, IncidentRequest request) {
        Incident incident = findById(id);
        applyRequest(incident, request);
        return repository.save(incident);
    }

    public void delete(Long id) {
        Incident incident = findById(id);
        repository.delete(incident);
    }

    private void applyRequest(Incident incident, IncidentRequest request) {
        incident.setTitle(request.title().trim());
        incident.setDescription(request.description());
        incident.setLocation(request.location());
        incident.setPriority(request.priority() == null ? IncidentPriority.MEDIUM : request.priority());
        incident.setStatus(request.status() == null ? IncidentStatus.OPEN : request.status());
    }
}