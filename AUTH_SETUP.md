# Browser-to-app sign-in

Browser-to-app username sign-in is not implemented or enabled. The previous local profile cannot safely act as a shared online identity, and Supabase Auth does not directly support username/password login. Do not transfer local password verifiers or bearer tokens through a URL.

Implement a username-capable identity provider with an established OAuth/OIDC Authorization Code + PKCE flow for native clients, exact redirect allowlists, short-lived one-time codes, session revocation, and platform-appropriate protected token storage. Configure its hosted login and production credentials outside the repository, then test existing browser sessions, new logins, cancellation, expired codes, and redirect handling on Windows, macOS and Android. Account recovery and costs need to be resolved with the provider. Local records currently do not sync or have account-based access control.
