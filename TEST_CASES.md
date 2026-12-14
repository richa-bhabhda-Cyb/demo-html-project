# WellPath Login Test Cases

| ID | Test case | Steps | Expected result |
|---|---|---|---|
| TC-01 | Page loads | Open `index.html` | WellPath patient portal displays with no layout errors. |
| TC-02 | Empty submission | Leave email and password empty, then select Sign in | Validation messages appear for both fields. |
| TC-03 | Invalid email | Enter `invalid-email` and a valid password | An invalid email message appears. |
| TC-04 | Short password | Enter a valid email and password shorter than 6 characters | A password-length validation message appears. |
| TC-05 | Valid sign-in | Enter a valid email and password of 6 or more characters | Status changes to “Sign-in details accepted” and button changes to “Signed in”. |
| TC-06 | Show password | Enter a password and select the eye button | Password becomes readable and the button announces “Hide password”. |
| TC-07 | Hide password | Select the eye button again | Password is masked and the button announces “Show password”. |
| TC-08 | Mobile layout | Open the page at a viewport below 800 px | Login card fills the screen and the preview panel is hidden. |
| TC-09 | Keyboard navigation | Tab through the page and activate controls | All controls are reachable and visibly identifiable with keyboard focus. |
| TC-10 | Successful login opens dashboard | Submit valid credentials | Page redirects to `dashboard.html`. |
| TC-11 | Add calories | Open Add calories, enter a meal and calorie amount, save | Total calories increase and the form closes. |
| TC-12 | Add daily health log | Complete the health log form and save | A new entry appears in Recent health logs and persists after refresh. |
| TC-13 | Replace entry for same date | Save two entries with the same date | Only one entry is stored for that date. |
| TC-14 | Dashboard updates from log | Add steps and sleep in a daily log, return to overview | Dashboard step and sleep metrics reflect the latest log. |
| TC-15 | Mobile dashboard | Open dashboard below 800 px | Sidebar becomes top navigation and panels stack vertically. |
| TC-16 | Create an account | Open Create account and submit valid name, email, password, and terms | Account is created and dashboard opens. |
| TC-17 | Duplicate account | Create a second account with an existing email | Duplicate-email validation appears. |
| TC-18 | Forgot-password OTP | Request recovery for a valid account | A 6-digit demo OTP appears and starts a 30-second countdown. |
| TC-19 | Expired recovery OTP | Wait for the 30-second countdown to finish | Code expires and password cannot be updated. |
| TC-20 | Reset password | Enter the valid OTP and 8-character password | Password is updated and sign-in opens. |
| TC-21 | Edit profile | Change profile name, details, and save | Profile summary and saved account update. |
| TC-22 | Logout | Select Log out from sidebar | User returns to sign-in page. |
| TC-23 | Doctor guidance card | Open dashboard | Doctor photo and daily health guidance are visible. |
| TC-24 | Add personal note | Enter note text and select Add note | Note appears immediately and persists after refresh. |
| TC-25 | Delete personal note | Select Delete on a note | Note is removed and note count updates. |
| TC-26 | Consistent login length | Enter fewer than 8 password characters on sign-in | Login rejects it with an 8-character minimum message. |
| TC-27 | Strong registration password | Create account with weak password | Registration rejects missing uppercase, lowercase, number, or symbol. |
| TC-28 | Matching registration passwords | Enter two different passwords | Confirm-password validation appears. |
| TC-29 | Matching reset passwords | Enter a strong password and a different confirmation | Reset confirmation validation appears. |
| TC-30 | Login attempt lockout | Enter wrong password five times | Account login is temporarily locked for 30 seconds. |
