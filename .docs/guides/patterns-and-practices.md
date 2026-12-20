---
title: Migrating presentation and reactive helpers
description: Import mapping for presenters, commands and RxJS helpers.
---

# Migrating presentation and reactive helpers

`@pixel-brewery/ngpel-mvp` has been removed. Its exports live in `@pixel-brewery/presenter-angular`
under the same names. Reactive helpers stay in `@pixel-brewery/ngpel-core/rx`.

## Import mapping

| Existing exports                                                                                                  | Import from                        |
| ----------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| Presenters and views, commands, controllers, refs, presenter behaviors, mentions, item actions and signal helpers | `@pixel-brewery/presenter-angular` |
| `onceOn`, `guardImplicitCloseAttempts`, `IAttentionRequestRef`, `IPreventableCloseAttempt`                        | `@pixel-brewery/ngpel-core/rx`     |

```typescript
import { command, Pageable, Refreshable, ViewPresenter } from '@pixel-brewery/presenter-angular';
import { guardImplicitCloseAttempts, onceOn } from '@pixel-brewery/ngpel-core/rx';
```

`onceOn` makes one subscription and forwards all source values until completion, error or cancellation.
Its result retains `.observable` and also supports `.unsubscribe()`. Callers that need exactly one value
pass `source.pipe(take(1))`.

## Toast visibility

`TOAST_VISIBILITY` and `IToastVisibility` have left `@pixel-brewery/ngpel-core`. An application that holds
toasts back declares its own token. The saved filter drawer of `ngpel-ui` always shows its warnings.
