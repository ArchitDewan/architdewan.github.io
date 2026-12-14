---
title: "Dracula for Slay the Spire 2"
summary: "Built and shipped a C#/.NET mod with a custom playable character and automated release packaging. Reached 100 total downloads on Nexus Mods."
role: Solo developer
stack: ["C#", ".NET 9", Godot, PowerShell, GitHub Actions]
skillsApplied: [Game integration, Build automation, Release packaging]
problem: Extend an existing game's combat and UI with a custom character, and package the result so players can install it reliably.
approach: Implemented character mechanics and integrated Godot assets. Added a script to compile the mod, export assets, build a versioned ZIP, and generate a SHA-256 checksum.
outcome: Published a playable release on Nexus Mods that reached 100 total downloads. GitHub Actions validates required assets and configuration.
repoUrl: https://github.com/ArchitDewan/slay-the-spire-2-dracula
liveUrl: https://www.nexusmods.com/slaythespire2/mods/1667
liveLabel: Nexus Mods
featured: true
date: 2026-12-04
visualVariant: dracula-release
---

## Implementation

Built a playable character with 15 upgradeable cards, custom combat behavior, and Godot UI and asset integration.

## Release workflow

The local build script validates project files, compiles the mod, exports Godot assets, and produces a versioned ZIP with a SHA-256 checksum. GitHub Actions separately checks required assets and configuration.
