# SuperGuard AI Skill (comprehensive, for coding agents)

Use this when integrating an ASP.NET Core app with SuperGuard (self-hosted auth/authz server). Prefer these facts over guessing. This file is safe to add to agent instructions.

## 1) Core facts
- SuperGuard is a self-hosted auth/authz server (one instance per business project). Not SaaS/shared.
- API base: `/api/super-guard`. Health: `GET /api/super-guard/home/health-check` (anonymous).
- Mode is deployment-time (`ApplicationMode`): `Standalone` | `MultiTenant` | `MultiCompany`. Pick before real data; do not switch modes on an existing populated DB.
- DB: SQL Server. Migrations apply automatically on startup.
- JWT: RS256. Public keys: `GET /.well-known/jwks.json`. Access tokens validated locally by consumer using JWKS.
- Admin UI = cookie auth (Management). Business app = JWT bearer (Business). Same identity store.

## 2) Mode rules (never guess)
| Mode | Scope | Key field | Route/group differences |
|---|---|---|---|
| `Standalone` | single scope | none | no tenant/company routes/keys |
| `MultiTenant` | tenant scope; user belongs to one tenant context | `tenantKey` (where applicable) | `/api/super-guard/tenants`; dashboard/history may take `tenantKey` |
| `MultiCompany` | company scope; user can belong to multiple companies | `companyKey` | `/api/super-guard/companies`; login/otp-login require `companyKey`; `POST /auth/select-company` (Company only); `POST /auth/logout-all-companies` (Company only); dashboard/history may take `companyKey` |

- Server registers only active-mode route/schema variant. Use the matching per-mode request/response shape.

## 3) HTTP auth rules
- Anonymous: login, generate-otp, otp-login, refresh-token, forgot-password, reset-password.
- JWT Bearer: change-password, select-company, logout/logout-all/logout-all-companies, sessions list/revoke, userinfo, phone/email verification request-code/verify-code.
- `X-API-Key` (machine-to-machine): `/users`, `/roles`, `/permissions`, `/dashboard`, `/history`, `/tenants` or `/companies`.
- JWT + `X-API-Key`: `/authorization/has-role|has-permission|has-permission-action`.
- Actions: `/actions` (JWT auth). Permissions API is Business-permission only; `Type` not client-selectable.
- Errors: RFC7807 ProblemDetails + stable `code`. 429 = `RATE_LIMIT_EXCEEDED`.

## 4) Auth endpoints (actual routes)
Base: `/api/super-guard/auth`
- `POST /login` (anon, mode-specific body)
- `POST /generate-otp` (anon, 204; OTP delivered via callback, never returned)
- `POST /otp-login` (anon, mode-specific)
- `POST /refresh-token` (anon) body `{ "refreshToken": "..." }`
- `POST /forgot-password` (anon, 204; reset token delivered via callback)
- `POST /reset-password` (anon)
- `POST /change-password` (JWT)
- `POST /select-company` (JWT, MultiCompany only)
- `POST /logout` / `POST /logout-all` (JWT); `POST /logout-all-companies` (JWT, MultiCompany only)
- `GET /sessions` (JWT); `DELETE /sessions/{sessionId}` (JWT)
- `GET /userinfo` (JWT, mode-specific response)
- `POST /phone-verification/request-code` (JWT, 204) / `POST /phone-verification/verify-code` (JWT, body `{ "code": "..." }`)
- `POST /email-verification/request-code` (JWT, 204) / `POST /email-verification/verify-code` (JWT, body `{ "code": "..." }`)

## 5) Callbacks (critical)
- SuperGuard DOES NOT send SMS/email. It POSTs to your Business Project callback URLs with `X-API-Key`.
- Config keys: `Callbacks:PostOtpUrl`, `PostPasswordResetUrl`, `PostPhoneNumberValidationUrl`, `PostEmailVerificationUrl`, `TimeoutSeconds`.
- Empty/missing URL = not configured => flow fails when used. Non-success/timeout/network fails flow. No automatic retries.
- Never expect OTP/reset/verification codes in API responses; never log secrets/codes/API keys.

## 6) SuperGuard.AspNetCore NuGet (consumer package)

### Install
```bash
dotnet add package SuperGuard.AspNetCore
```
Targets `net10.0`.

### Configure (`SuperGuard` section / `SuperGuard__*` env vars)
| Key | Required | Meaning |
|---|---|---|
| `BaseUrl` | yes | absolute http(s) SuperGuard URL |
| `Issuer` | yes | must equal server `Jwt:Issuer` |
| `Audience` | yes | must equal server `Jwt:Audience` |
| `ApiKey` | yes | server `ApiKey:Key`; sent as `X-API-Key` (never logged) |
| `ClockSkewSeconds` | no (300) | token lifetime tolerance, 0..3600 |
| `CheckerTimeoutSeconds` | no (10) | JWKS/checker timeout seconds, 1..600 |
| `MaxJwksAgeSeconds` | no (300) | JWKS cache upper bound, 0..3600 |

Invalid/missing config fails fast at startup. Env vars override appsettings.

### Register
```csharp
builder.Services.AddSuperGuard(builder.Configuration); // binds "SuperGuard"
var app = builder.Build();
app.UseAuthentication();
app.UseAuthorization();
```
This wires: options validation, JWT Bearer local validation (RS256, JWKS cached, unknown-kid refresh), live authz handlers, fail-closed 503 result handler, and typed `ISuperGuardClient`.

### Authorization (live, fail-closed)
- `[Authorize(Roles = "admin,manager")]` => live `has-role` (`roleNames` OR). One check call.
- `.RequireAuthorization("orders")` => live `has-permission?permissionName=orders`.
- `.RequireAuthorization("orders.read")` => live `has-permission-action?permissionName=orders&actionName=read`.
- Permission-only grant satisfies action check.
- Package forwards the user's JWT to SuperGuard checker; SuperGuard resolves tenant/mode/bypass rules. JWT role claims are NOT source of truth.
- Outcomes: 200+allowed=true => allow; allowed=false => 403; checker unreachable/timeout/non-2xx/malformed => 503 (fail closed). Unauthenticated => 401. No caching.

## 7) ISuperGuardClient (injectable typed client)
- Inject `ISuperGuardClient`. Implementation: `SuperGuardClient` (typed HttpClient, `IHttpClientFactory`, base from `SuperGuard:BaseUrl`).
- Central handler attaches `X-API-Key` only to SuperGuard-origin requests (and only when call requires API key). Accept-Language is forwarded from current request culture when present.
- Auth rules mirror server:
  - Anonymous methods: no API key, no bearer.
  - JWT methods: require `accessToken` param; send `Authorization: Bearer ...`; no API key.
  - API-key methods: send `X-API-Key`; no bearer.
- Generic escape hatches (relative URL only):
  - `SendAsync<TResult>(HttpMethod method, string relativeUrl, object? requestBody=null, CancellationToken ct=default)` (API-key path)
  - `SendAsync(method, relativeUrl, body, ct)` (API-key, no body result)
  - `SendAuthorizedAsync<TResult>(method, relativeUrl, accessToken, body, ct)` (bearer, no API key)
  - `SendAuthorizedAsync(method, relativeUrl, accessToken, body, ct)`

### Semantics (important)
- Pick per-mode family matching your deployment (Standalone/Tenant/Company). Do not call Company-only methods in Standalone/Tenant.
- Create: null `roleIds`/`tenantAccesses`/`globalRoleIds` normalized to empty list (server returns 400 if required access missing).
- Update/set-roles: `null` = no change; non-null list = REPLACE (never append).
- `UpdateProfileAsync(userId, ...)` takes target user id in body (no signed-in user on machine-to-machine endpoint).
- List/lookup accept explicit `excludeUserId` where supported.
- Server clamps list/lookup `pageSize` to 1..50; trend `period` must be 1..365.

### Auth methods
Anonymous (no key, no bearer):
- `LoginStandaloneAsync(identifier, password, ct)` -> `TokenResponse`
- `LoginTenantAsync(identifier, password, tenantKey?, ct)` -> `TokenResponse`
- `LoginCompanyAsync(identifier, password, companyKey, ct)` -> `TokenResponse` (`companyKey` required)
- `GenerateOtpStandaloneAsync(identifier, ct)` / `GenerateOtpTenantAsync(identifier, tenantKey?, ct)` / `GenerateOtpCompanyAsync(identifier, ct)` -> void (server 204)
- `OtpLoginStandaloneAsync(identifier, otp, ct)` / `OtpLoginTenantAsync(identifier, otp, tenantKey?, ct)` / `OtpLoginCompanyAsync(identifier, otp, companyKey, ct)` -> `TokenResponse`
- `RefreshTokenAsync(refreshToken, ct)` -> `TokenResponse`
- `ForgotPasswordStandaloneAsync(email, ct)` / `ForgotPasswordTenantAsync(email, ct)` / `ForgotPasswordCompanyAsync(email, ct)` -> void (server 204)
- `ResetPasswordStandaloneAsync(identifier, resetToken, newPassword, ct)` / `ResetPasswordTenantAsync(identifier, resetToken, newPassword, tenantKey?, ct)` / `ResetPasswordCompanyAsync(identifier, resetToken, newPassword, ct)` -> void

Bearer (accessToken required, no API key):
- `ChangePasswordAsync(accessToken, currentPassword, newPassword, ct)`
- `SelectCompanyAsync(accessToken, companyKey, ct)` -> `TokenResponse` (MultiCompany only)
- `LogoutAsync(accessToken, ct)` / `LogoutAllAsync(accessToken, ct)` / `LogoutAllCompaniesAsync(accessToken, ct)` (Company only)
- `GetSessionsAsync(accessToken, ct)` -> `IReadOnlyList<UserSessionDto>`
- `RevokeSessionAsync(accessToken, sessionId, ct)`
- `RequestPhoneVerificationCodeAsync(accessToken, ct)` / `VerifyPhoneNumberAsync(accessToken, code, ct)`
- `RequestEmailVerificationCodeAsync(accessToken, ct)` / `VerifyEmailAsync(accessToken, code, ct)`
- `GetStandaloneUserInfoAsync(accessToken, ct)` -> `StandaloneUserInfoResponse`
- `GetTenantUserInfoAsync(accessToken, ct)` -> `MultiTenantUserInfoResponse`
- `GetCompanyUserInfoAsync(accessToken, ct)` -> `MultiCompanyUserInfoResponse`

### Tenants/Companies methods (API key)
Tenant (MultiTenant deployments):
- `CreateTenantAsync(name, key, description, ct)` -> `TenantResponse`
- `GetTenantsAsync(pageNumber, pageSize, searchTerm?, isActive?, sortBy?, sortDirection?, ct)` -> `PagedResult<TenantResponse>`
- `GetTenantAsync(key, ct)` -> `TenantResponse`
- `UpdateTenantAsync(key, name, newKey, description, ct)` -> `TenantResponse`
- `DeleteTenantAsync(key, ct)`
- `SetTenantActiveAsync(key, isActive, ct)` -> `TenantResponse`
- `GetTenantsLookupAsync(pageNumber, pageSize, searchTerm?, isActive?, ct)` -> `PagedResult<TenantLookupItemDto>`

Company (MultiCompany deployments):
- `CreateMultiCompanyAsync(name, key, description, ct)` -> `CompanyResponse`
- `GetMultiCompaniesAsync(pageNumber, pageSize, searchTerm?, isActive?, sortBy?, sortDirection?, ct)` -> `PagedResult<CompanyResponse>`
- `GetMultiCompanyAsync(key, ct)` -> `CompanyResponse`
- `UpdateMultiCompanyAsync(key, name, newKey, description, ct)` -> `CompanyResponse`
- `DeleteMultiCompanyAsync(key, ct)`
- `SetMultiCompanyActiveAsync(key, isActive, ct)` -> `CompanyResponse`
- `GetMultiCompaniesLookupAsync(pageNumber, pageSize, searchTerm?, isActive?, ct)` -> `PagedResult<CompanyLookupItemDto>`

### Users methods (API key)
Common:
- `DeleteUserAsync(id, ct)` / `ActivateUserAsync(id, ct)` / `DeactivateUserAsync(id, ct)` / `UnlockUserAsync(id, ct)`
- `RemoveUserRoleAsync(id, roleId, ct)`
- `UpdateProfileAsync(userId, email, firstName?, lastName?, phoneNumber?, nationalId?, ct)` -> `ProfileResponse` (userId in body)
- `GetUserCompaniesAsync(id, ct)` -> `IReadOnlyList<UserCompanyItemDto>` (MultiCompany)

Standalone:
- `GetStandaloneUsersAsync(pageNumber, pageSize, searchTerm?, isActive?, tenantKey?, excludeUserId?, sortBy?, sortDirection?, ct)` -> `PagedResult<StandaloneUserResponse>`
- `GetStandaloneUserAsync(id, ct)` -> `StandaloneUserResponse`
- `CreateStandaloneUserAsync(email, userName, firstName?, lastName?, phoneNumber?, nationalId?, password, roleIds?, ct)` -> `StandaloneUserResponse`
- `UpdateStandaloneUserAsync(id, email, userName, firstName?, lastName?, phoneNumber?, nationalId?, roleIds?, ct)` -> `StandaloneUserResponse`
- `GetStandaloneUserRolesAsync(id, ct)` -> `IReadOnlyList<StandaloneUserRoleDto>`
- `SetStandaloneUserRolesAsync(id, roleIds, ct)` (replace)
- `GetStandaloneUsersLookupAsync(pageNumber, pageSize, searchTerm?, isActive?, excludeUserId?, ct)` -> `PagedResult<UserLookupItemDto>`
- `CheckStandaloneUsernameAvailabilityAsync(userName, phoneNumber?, email?, ct)` -> `UsernameAvailabilityResponse`

Tenant:
- `GetMultiTenantUsersAsync(...)` -> `PagedResult<MultiTenantUserResponse>`
- `GetMultiTenantUserAsync(id, ct)` -> `MultiTenantUserResponse`
- `CreateMultiTenantUserAsync(..., tenantAccesses?, ct)` (tenant access shape: `UserTenantAssignmentDto(TenantKey, RoleIds)`)
- `UpdateMultiTenantUserAsync(..., tenantAccesses?, ct)`
- `GetMultiTenantUserRolesAsync(id, ct)` -> `IReadOnlyList<MultiTenantUserRoleDto>`
- `SetMultiTenantUserRolesAsync(id, IReadOnlyList<MultiTenantRoleAssignmentDto> tenantAccesses, ct)`
- `GetMultiTenantUsersLookupAsync(pageNumber, pageSize, searchTerm?, isActive?, tenantKey?, excludeUserId?, ct)`
- `CheckTenantUsernameAvailabilityAsync(tenantKey, userName, phoneNumber?, email?, ct)`

Company:
- `GetMultiCompanyUsersAsync(...)` -> `PagedResult<MultiCompanyUserResponse>`
- `GetMultiCompanyUserAsync(id, ct)` / `CreateMultiCompanyUserAsync(..., globalRoleIds?, tenantAccesses?, ct)` / `UpdateMultiCompanyUserAsync(...)`
- `GetMultiCompanyUserRolesAsync(id, ct)` -> `MultiCompanyUserRolesResponse`
- `SetMultiCompanyUserRolesAsync(id, IReadOnlyList<MultiCompanyUserRoleAssignmentDto> companyAccesses, ct)` (each: `CompanyKey`, `RoleIds?`)
- `GetMultiCompanyUsersLookupAsync(pageNumber, pageSize, searchTerm?, isActive?, tenantKey?, excludeUserId?, ct)`
- `CheckCompanyUsernameAvailabilityAsync(companyKey?, userName, phoneNumber?, email?, ct)`

### Roles methods (API key)
Common: `DeleteRoleAsync(id, ct)`
Standalone:
- `GetStandaloneRolesAsync(pageNumber, pageSize, searchTerm?, sortBy?, sortDirection?, ct)` -> `PagedResult<StandaloneRoleResponse>`
- `GetStandaloneRoleAsync(id, ct)` / `CreateStandaloneRoleAsync(name, permissions?, ct)` / `UpdateStandaloneRoleAsync(id, name, permissions?, ct)`
- `GetStandaloneRolesLookupAsync(pageNumber, pageSize, searchTerm?, ct)`

Tenant (tenantKey required):
- `GetMultiTenantRolesAsync(pageNumber, pageSize, tenantKey, searchTerm?, sortBy?, sortDirection?, ct)` -> `PagedResult<RoleResponse>`
- `GetMultiTenantRoleAsync(id, ct)` / `CreateMultiTenantRoleAsync(name, tenantKey, permissions?, ct)` / `UpdateMultiTenantRoleAsync(id, name, tenantKey, permissions?, ct)`
- `GetMultiTenantRolesLookupAsync(pageNumber, pageSize, tenantKey, searchTerm?, ct)`

Company (tenantKey/companyKey optional filter):
- `GetMultiCompanyRolesAsync(pageNumber, pageSize, tenantKey?, searchTerm?, sortBy?, sortDirection?, ct)` -> `PagedResult<MultiCompanyRoleResponse>`
- `GetMultiCompanyRoleAsync(id, ct)` / `CreateMultiCompanyRoleAsync(name, tenantKey?, permissions?, ct)` / `UpdateMultiCompanyRoleAsync(id, name, tenantKey?, permissions?, ct)`
- `GetMultiCompanyRolesLookupAsync(pageNumber, pageSize, tenantKey?, searchTerm?, ct)`

`permissions` param type: `IReadOnlyList<RolePermissionSelectionDto>?` where `RolePermissionSelectionDto(PermissionId, ActionId?)` (`ActionId` null = permission-only grant).

### Permissions methods (API key, Business-only)
- `CreatePermissionAsync(name, description?, actionIds?, ct)` -> `PermissionResponse`
- `GetPermissionsAsync(pageNumber, pageSize, searchTerm?, actionId?, sortBy?, sortDirection?, ct)` -> `PagedResult<PermissionResponse>`
- `GetPermissionAsync(id, ct)` -> `PermissionResponse`
- `UpdatePermissionAsync(id, name, description?, actionIds?, ct)` -> `PermissionResponse`
- `DeletePermissionAsync(id, ct)`
Notes: API forces Business permission type; Management permission ids/names are hidden (404). `actionIds` null on update = no change (per server semantics).

### Dashboard methods (API key, read-only)
- `GetDashboardSummaryAsync(tenantKey?, ct)` -> `DashboardSummaryResponse`
- `GetCompanyDashboardSummaryAsync(companyKey?, ct)` -> `CompanyDashboardSummaryResponse`
- `GetDashboardNewUsersAsync(tenantKey?, ct, companyKey?)` -> `DashboardNewUsersResponse`
- `GetDashboardRegistrationTrendAsync(periodDays?, tenantKey?, ct, companyKey?)` -> `DashboardTrendResponse` (`periodDays` 1..365)
- `GetDashboardRecentUsersAsync(tenantKey?, ct, companyKey?)` -> `IReadOnlyList<DashboardRecentUserRecord>`
- `GetDashboardAccountsAttentionAsync(tenantKey?, ct, companyKey?)` -> `DashboardAttentionResponse`
- `GetDashboardRecentActivitiesAsync(tenantKey?, ct)` -> `IReadOnlyList<DashboardActivityRecord>`
- `GetCompanyDashboardRecentActivitiesAsync(companyKey?, ct)` -> `IReadOnlyList<CompanyDashboardActivityRecord>`

### History methods (API key, read-only)
- `GetStandaloneAuditLogsAsync(pageNumber?, pageSize?, fromDateUtc?, toDateUtc?, action?, actorSearchTerm?, sortBy?, sortDirection?, ct)` -> `PagedResult<StandaloneAuditLogListItem>`
- `GetAuditLogsAsync(..., tenantKey?, ...)` -> `PagedResult<AuditLogListItem>`
- `GetCompanyAuditLogsAsync(..., companyKey?, ...)` -> `PagedResult<CompanyAuditLogListItem>`
- `GetStandaloneAuditLogAsync(id, ct)` -> `StandaloneAuditLogDetail`
- `GetAuditLogAsync(id, ct)` -> `AuditLogDetail`
- `GetCompanyAuditLogAsync(id, ct)` -> `CompanyAuditLogDetail`
- `GetAuditLogActionsAsync(ct)` -> `IReadOnlyList<string>`

## 8) Key DTO shapes
- `PagedResult<T>(Items, TotalCount, PageNumber, PageSize)` + `TotalPages`.
- `TokenResponse(AccessToken, RefreshToken, ExpiresIn, IssuedAt, ExpiresAt)`; polymorphic runtime types: `AuthenticatedResponse`, `MultiCompanySelectionRequiredResponse`.
- `UserSessionDto(SessionId, DeviceName, DeviceType, IpAddress, CreatedAt, LastActivityAt, ExpiresAt, IsCurrent)`.
- `UserInfoResponse` variants: Standalone / MultiTenant (has `Tenant`) / MultiCompany (has `Company`).
- `RolePermissionSelectionDto(PermissionId, ActionId?)`.
- `UserTenantAssignmentDto(TenantKey, RoleIds)` (tenant/company user assignment); `MultiTenantRoleAssignmentDto(TenantKey, RoleIds)` (set-roles Tenant/Company mode shapes per API); `MultiCompanyUserRoleAssignmentDto(CompanyKey, RoleIds?)`.
- `UpdateProfileRequest(UserId, Email, FirstName?, LastName?, PhoneNumber?, NationalId?)` / `ProfileResponse(...)`.

## 9) Errors
- `SuperGuardApiException` : `SuperGuardClientException` — has `Status`, `ErrorCode`, `Title`, `Detail`, `Message`.
- `SuperGuardTransportException` : `SuperGuardClientException` — network/timeout/TLS/connectivity failure.
- `SuperGuardClientException` — base (also invalid URL/body contract issues).
- Cancellation (`OperationCanceledException` with caller token) is rethrown.
- Common codes (`SuperGuardErrorCodes`): `TENANT_NOT_FOUND/ALREADY_EXISTS`, `COMPANY_NOT_FOUND/ALREADY_EXISTS/INACTIVE`, `USER_NOT_FOUND/ALREADY_EXISTS/ROLE_ASSIGNMENT_NOT_FOUND`, `ROLE_NOT_FOUND/ALREADY_EXISTS/PERMISSION_CONFLICT`, `PERMISSION_NOT_FOUND/ALREADY_EXISTS/NAME_INVALID/ACTIONS_NOT_FOUND`, `DASH_INVALID_PERIOD`, `AUDIT_LOG_NOT_FOUND`.

## 10) Server config essentials (for deployment)
- `ConnectionStrings__SuperGuard`, `ApplicationMode`.
- `Jwt__Issuer/Jwt__Audience/Jwt__AccessTokenLifetimeMinutes/Jwt__RefreshTokenLifetimeDays/Jwt__ClockSkewSeconds`.
- `SigningKeys__Directory=/keys` (persist volume), `SigningKeys__KeySizeBits`, `SigningKeys__JwksCacheSeconds`.
- `ApiKey__Key` (strong secret).
- Initial super-admin (first startup only): `InitialSuperAdmin__Email`, `InitialSuperAdmin__PhoneNumber` (canonical E.164, e.g. `+15555550100`), `InitialSuperAdmin__TemporaryPassword` (min 8, digit, lower, upper). Username fixed to `admin`.
- `Callbacks__*` URLs + `Callbacks__TimeoutSeconds`.
- `TokenLifetimes__OtpLoginMinutes/PhoneVerificationMinutes/EmailVerificationMinutes/PasswordResetMinutes`.
- `RateLimiting__*` (FixedWindow/SlidingWindow, per-endpoint by endpoint Name).

## 11) Agent do/don't
- Do pick method family matching deployment mode. Do handle 204/void for OTP + forgot-password.
- Do send `companyKey` for MultiCompany login/OTP login; do use `select-company` only in MultiCompany.
- Do treat role-only as valid (no permissions required). Do use permission-only grant when it should satisfy action checks.
- Do keep secrets/codes/tokens out of logs and source.
- Don't guess routes/schemas for wrong mode. Don't call SuperGuard SMS/email directly (callbacks only).
- Don't assume permissions API exposes Management permissions. Don't rely on JWT role claims for authz decisions (package checks live).
