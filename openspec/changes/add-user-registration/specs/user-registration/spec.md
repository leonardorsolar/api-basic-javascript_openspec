## ADDED Requirements

### Requirement: Register New User

The system SHALL accept a POST request to `/users/register` containing email and password in the request body. Upon successful registration, the system SHALL store the user in memory and return a 201 status code with the newly created user object (containing id, email, createdAt, but NOT the password).

#### Scenario: Successful user registration

-   **WHEN** a POST request is sent to `/users/register` with valid email and password
-   **THEN** return status 201
-   **AND** return user object with id, email, and createdAt
-   **AND** user is stored in memory for future authentication

#### Scenario: Registration with missing email

-   **WHEN** a POST request is sent to `/users/register` without email field
-   **THEN** return status 400
-   **AND** return error message indicating email is required

#### Scenario: Registration with missing password

-   **WHEN** a POST request is sent to `/users/register` without password field
-   **THEN** return status 400
-   **AND** return error message indicating password is required

### Requirement: Validate Email Format

The system SHALL validate that the provided email is in a valid format before accepting the registration. Email validation SHALL check for the presence of an @ symbol and a domain.

#### Scenario: Invalid email format

-   **WHEN** a POST request is sent to `/users/register` with invalid email format
-   **THEN** return status 400
-   **AND** return error message indicating email format is invalid

#### Scenario: Valid email format

-   **WHEN** a POST request is sent with email containing @ and domain (e.g., user@example.com)
-   **THEN** email validation passes

### Requirement: Validate Password Strength

The system SHALL require passwords to be at least 6 characters long.

#### Scenario: Password too short

-   **WHEN** a POST request is sent to `/users/register` with password shorter than 6 characters
-   **THEN** return status 400
-   **AND** return error message indicating password must be at least 6 characters

#### Scenario: Password meets minimum length

-   **WHEN** a POST request is sent with password of 6 or more characters
-   **THEN** password validation passes

### Requirement: Prevent Duplicate Email Registration

The system SHALL prevent registration of email addresses that are already in use. If a duplicate email is detected, return a 409 Conflict response.

#### Scenario: Duplicate email registration

-   **WHEN** a POST request is sent to `/users/register` with an email already registered
-   **THEN** return status 409
-   **AND** return error message indicating email is already in use

#### Scenario: Unique email registration

-   **WHEN** a POST request is sent with an email not previously registered
-   **THEN** duplicate check passes and registration proceeds

### Requirement: Generate User ID

The system SHALL automatically generate a unique identifier (id) for each registered user. The id SHALL be included in the registration response.

#### Scenario: User ID generation

-   **WHEN** a user successfully registers
-   **THEN** the returned user object contains a unique id
-   **AND** id is included in subsequent user data

### Requirement: Record Registration Timestamp

The system SHALL record the timestamp when a user registers. This timestamp SHALL be included in the user object as `createdAt`.

#### Scenario: Timestamp recording

-   **WHEN** a user successfully registers
-   **THEN** the returned user object includes a createdAt timestamp
-   **AND** timestamp reflects the time of registration
