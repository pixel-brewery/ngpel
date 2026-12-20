---
title: Patterns
description: Design rules shared by all ngpel packages.
---

# Patterns

- Ports are abstract classes (contract and DI token in one); adapters are concrete classes.
- Composition: `provide<Feature>(config?, ...features)` plus `with<Option>()` feature factories.
- ngpel ships no presenter layer. Components take inputs and emit outputs, controllers expose methods, and the application binds its presenters, for example from `@pixel-brewery/presenter-angular`.
