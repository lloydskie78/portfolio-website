'use client';

import { useActionState } from 'react';
import { signIn } from './actions';

export default function LoginForm() {
  const [state, action, pending] = useActionState(signIn, {});
  return (
    <main className="an-login">
      <form action={action}>
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required autoFocus aria-describedby={state.error ? 'login-error' : undefined} />
        <button type="submit" disabled={pending}>Sign in</button>
        {state.error && <p id="login-error" role="alert">{state.error}</p>}
      </form>
    </main>
  );
}
