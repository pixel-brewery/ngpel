---
title: Migrating presentation and reactive helpers
description: Import mapping and compatibility contracts for adopting Presenter and the ngpel RxJS helpers.
---

# Migrating presentation and reactive helpers

Views, presenters, behaviors and commands are no longer part of ngpel. They live in
`@pixel-brewery/presenter-angular`, which keeps the names and behavior of the former
`@pixel-brewery/ngpel-mvp`. Reactive helpers stay in `@pixel-brewery/ngpel-core/rx`. Use the mapping
below to split imports and check the compatibility contracts before removing the previous implementation.

## Import mapping

| Existing exports                                                                                                        | Entry point                        |
| ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| `ViewPresenter`, `IViewPresenter`, `View`, `IView`, `VIEW_PRESENTER`                                                    | `@pixel-brewery/presenter-angular` |
| Commands, their factories, `CommandDirective` and `onAsyncAwaitResult`                                                  | `@pixel-brewery/presenter-angular` |
| Controllers, host interfaces, `PresenterControllerFactory`, `useController`, `usePresenterController`                   | `@pixel-brewery/presenter-angular` |
| `AbortRef`, `LoadingRef`, `LockRef`, `DisposableRef`, `InitializableRef`                                                | `@pixel-brewery/presenter-angular` |
| All presenter behaviors, their interfaces, behavior constructor types, `DEFAULT_PAGE_SIZE`, `withUndoRedo`              | `@pixel-brewery/presenter-angular` |
| `ViewMentionRegistry`, `IViewMentionSource`, `IViewMentionOption`                                                       | `@pixel-brewery/presenter-angular` |
| `SignalSubject`, `SignalOperator`, signal `pipe`/`map`, `trackableSignal`, `TrackableSignalOptions`, `ITrackableSignal` | `@pixel-brewery/presenter-angular` |
| `onceOn`, `guardImplicitCloseAttempts`, `IAttentionRequestRef`, `IPreventableCloseAttempt`                              | `@pixel-brewery/ngpel-core/rx`     |

Split imports that combine presentation APIs and Rx helpers:

```typescript
import { command, Mentionable, Pageable, Refreshable, ViewPresenter } from '@pixel-brewery/presenter-angular';
import { guardImplicitCloseAttempts, onceOn } from '@pixel-brewery/ngpel-core/rx';
```

The command binding moves with it: `[ngpCommand]` becomes `[presenterCommand]`, and the inputs
`ngpCommandParameter`, `ngpCommandParameterFromEvent`, `ngpCommandPreventDefault` and
`ngpCommandStopPropagation` become `presenterCommandParameter`, `presenterCommandParameterFromEvent`,
`presenterCommandPreventDefault` and `presenterCommandStopPropagation`.

## Compatibility contracts

- `ViewPresenter` retains the protected `loading(boolean)` method. Its counter is shared with
  `loadingRef` and `withLoading`, so manually tracked work can overlap automatic tracking.
- `IPresenterController<TPresenter>`, `IPresenterControllerHostRef<TPresenter>` and
  `PresenterControllerFactory<TPresenter, TController>` retain their original generic forms.
  The newer `PresenterControllerFactory<TController>` form also works.
- `host.injector` exposes the controller's injection context. The deprecated `host.presenter`
  property retains its historical runtime value: the same injector, originally cast to the
  presenter type. It is not a presenter instance. Controllers resolve collaborators through
  `inject()` or `host.injector`.
- `onceOn` makes one subscription and forwards all source values until completion, error or
  cancellation. Its result retains `.observable` and also supports `.unsubscribe()`.
  Existing ngpel callers that need exactly one value pass `source.pipe(take(1))`.
- `trackableSignal` retains existing writable-signal identity and records writes through that
  signal's own `set` and `update` methods. History and undo/redo gates remain reactive, and a
  cleared history can be used again.

## Application replacement

1. Install `@pixel-brewery/presenter-angular` and compatible ngpel packages, and split the existing imports using the mapping above.
2. Keep feature presenters, mention contributors, view templates and application providers in the
   application. A routed Angular application already supplies the mention registry's `Location`.
3. Run the application's typecheck, tests and Angular build against the installed packages.
4. Remove the source project and its TypeScript path mapping once no imports reference it.

The ngpel Angular consumer fixture builds from packed distributions and exercises the migrated
behaviors. Product replacement and package publication are separate owner-controlled steps.
