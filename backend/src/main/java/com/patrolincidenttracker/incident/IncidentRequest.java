package com.patrolincidenttracker.incident;

import jakarta.validation.constraints.NotBlank;

public record IncidentRequest(
        @NotBlank String title,
        String description,
        String location,
        IncidentPriority priority,
        IncidentStatus status
) {
}