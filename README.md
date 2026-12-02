# Address Book — React Native 

An Expo / React Native demo application implementing a four-digit sum verification flow and a local address book. Built for the Brained React Native internship assessment.

## Features

- Four-digit numeric input and digit-sum validation (leading zeros supported).
- React Navigation stack with conditional guest / verified screens.
- Add, read, edit and delete addresses using Redux Toolkit and FlatList.
- Required field checks, 70-character address limit and counter, optional landmark (up to 100 characters), six-digit pincode.
- Cross-platform delete confirmation modal, empty state and sign out.
- AsyncStorage persistence with serialized writes and visible storage error feedback.

## Run locally

```sh
npm ci
npx expo-doctor
node --test tests/assignment.test.cjs
npx expo start --web
```

For a compatible physical Android or iOS device, use `npx expo start --lan` and a matching Expo Go or development build. The web preview is useful for early testing; it does not replace testing an Android APK.

## Architecture

- `src/screens`: Login, address list, shared add/edit form.
- `src/components`: Reusable input, button, card and empty state.
- `src/navigation`: Guest and verified native-stack navigation.
- `src/redux`: Store and address CRUD slice, with stable generated IDs.
- `src/utils`: Pure form validation and input normalization.
- `src/services`: Local storage reads/writes; initialized by App.js before showing the app.
- `tests`: Node test runner for validation and Redux CRUD logic.

Form inputs and verification session are local React state; the shared address collection lives in Redux. The app loads saved addresses before rendering the navigator and subscribes to address changes for persistence.

## Android APK

An EAS preview build profile is provided. Sign in to your own Expo account and configure/link the project if prompted:

```sh
npx eas-cli@latest login
npx eas-cli@latest build --platform android --profile preview
```

The Android preview APK was built successfully with EAS and installed on a physical Android device.

## Manual acceptance tests

1. Enter `1234` / `11`: error; then `1234` / `10`: address list opens.
2. Check invalid numbers, blank sum and `0000` / `0`.
3. Verify empty state; open Add Address and try saving empty fields.
4. Try a short pincode; verify the 70-character counter and optional landmark.
5. Add two valid addresses; edit one and confirm the other is unchanged.
6. Delete one address: cancel first, then confirm; delete all to see the empty state.
7. Add another address, close/reopen the app, verify again and check that the address is still present.
8. Check scrolling, keyboard, back navigation, sign out, and small screen layouts on Android and web.
9. Capture your actual screenshots or demo video; place them under `screenshots/` or provide a separate link.

## Limitations

- The number check is demonstration logic, not real authentication or access control.
- Addresses are stored only on the current device/browser profile, not synchronized or encrypted. Do not enter sensitive real addresses for the demo.
- City, state, country and pincode are checked for format/required values, not verified against an external address database.
- No backend, external address API, or multi-user accounts are included (not required).
- Testing on other Android devices and iOS has not been confirmed. See the submission verification results below for the scope of testing.

<!-- submission-results:start -->
## Submission verification

- [Android APK / EAS build](https://expo.dev/accounts/dhruvmankame/projects/brained-address-book/builds/e897eae4-7515-4476-98bb-68cce64101bf) (successful build; use the build page to download the APK).
- Automated tests: five passing tests covering login, address validation and Redux CRUD.
- Android manual testing (reported): valid and invalid digit-sum login, navigation, add/save, edit/update, delete confirmation and deletion.
- Android restart persistence, delete cancellation, empty state and invalid address form inputs were not yet confirmed at the time of this update. Update this section after testing them.
- Screenshots, if supplied, are in `screenshots/`.
<!-- submission-results:end -->

## Assignment Deliverables

- [Download Android APK](../../raw/main/Address%20Book.apk)
- [Download Demonstration Video](../../raw/main/Address_book.mp4)
- Complete application source code and automated tests are available in this repository.

