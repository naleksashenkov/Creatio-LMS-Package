# Creatio-LMS-Package

A Creatio 8 learning-management package: courses built from modules, study materials and tests, assigned to audiences and tracked per student.

## What it does

**Course structure.** A course is composed of modules through a link entity, each module carrying its own files and education materials. Courses have audiences, file libraries, and grade and difficulty settings.

**Enrolment and progress.** "My courses" and "my course module" records track an individual's progress, with study-status and module-status lookups driving the state machine. Five case (DCM) schemas manage the stage flows, including a start-condition lookup that decides when a course opens.

**Testing.** Tests belong to a course and carry questions and answers, categorised by test type and category, with processes for adding questions and recording answers.

**Delivery.** Processes cover assigning a course to an audience, attaching files, and opening the video-watching page. Course and module event listeners keep derived state consistent, and a course service holds the shared logic.

## Layout

| Path | Contents |
|---|---|
| `descriptor.json` | package identity and its 4 base-package dependencies |
| `Schemas/` | 79 schemas — 25 entities, 38 client, 7 processes, 5 cases, 4 source code |
| `Resources/` | localisable captions and strings per schema |
| `Data/` | bound data: status, type and grade lookups, section registration |

Uses both UI generations — Freedom UI form and list pages for the main sections, classic pages and details elsewhere.

## Notes

Several schemas originally carried generated names of the form `<prefix><timestamp>`; they have been renamed to match their captions (`Course`, `Module`, `EducationMaterial`, `Test`).

Written against Creatio 8.

Written from my own work on Creatio integrations; published as a reference implementation, no client data included.
