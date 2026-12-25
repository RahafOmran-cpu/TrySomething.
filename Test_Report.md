# TrySomething – Test Report

## 1. Project Information

- Project Name: TrySomething
- Phase: Phase 3 – Apply and Configure
- Development Environment: Visual Studio Code
- Technologies: HTML, CSS, and JavaScript

## 2. Testing Objectives

The purpose of testing is to verify that the website pages,
navigation links, resources, responsive layouts, and interactive
features work as expected.

## 3. Testing Environment

- Operating System: Windows
- Web Browser: Microsoft Edge
- Additional Browser: Google Chrome – Pending
- Screen Sizes: Desktop, Tablet, and Mobile

## 4. Test Cases

| Test ID | Test Case | Expected Result | Status |
|---------|-----------|-----------------|--------|
| TC-01 | Open the home page | The home page loads correctly. | Pending |
| TC-02 | Test navigation links | Each link opens the intended page. | Pending |
| TC-03 | Check CSS integration | All pages display the correct styling. | Pending |
| TC-04 | Check JavaScript integration | Interactive functions load correctly. | Pending |
| TC-05 | Check images and icons | All images and icons appear correctly. | Pending |
| TC-06 | Test image gallery | Clicking a thumbnail changes the main image. | Pass |
| TC-07 | Test available dates | The selected date changes color. | Pass |
| TC-08 | Test favorite button | The heart and button text change when clicked. | Pass |
| TC-09 | Test Explore favorite hearts | Each heart changes independently when clicked. | Pending |
| TC-10 | Test View More | Two additional activities appear. | Pending |
| TC-11 | Test View Less | Additional activities are hidden. | Pending |
| TC-12 | Search for Hiking | Hiking Adventure appears. | Pending |
| TC-13 | Filter by category | Matching activities appear. | Pending |
| TC-14 | Filter by budget | Activities within the selected budget appear. | Pending |
| TC-15 | Filter by location | Activities in the selected location appear. | Pending |
| TC-16 | Filter by activity type | Matching indoor or outdoor activities appear. | Pending |
| TC-17 | Test Clear Filters | Default activities and filters are restored. | Pending |
| TC-18 | Search for an unavailable activity | A no results message appears. | Pending |
| TC-19 | Remove a favorite activity | The selected activity disappears. | Pass |
| TC-20 | Test Undo | The last removed activity returns. | Pass |
| TC-21 | Test favorites counter | The counter updates after removing an activity. | Pass |
| TC-22 | Remove all favorite activities | The empty favorites message appears. | Pass |
| TC-23 | Submit an empty contact form | Required field validation appears. | Pending |
| TC-24 | Enter an invalid email | Email validation appears. | Pending |
| TC-25 | Complete the contact form | A demonstration confirmation appears. | Pending |
| TC-26 | Test personalized recommendations | Matching activities appear. | Pending |
| TC-27 | Test unmatched preferences | A no matching activities message appears. | Pending |
| TC-28 | Test desktop layout | Content displays correctly on desktop. | Pending |
| TC-29 | Test tablet layout | Content adapts to tablet screen sizes. | Pending |
| TC-30 | Test mobile layout | Content adapts to mobile screen sizes. | Pending |
| TC-31 | Test footer links | Footer navigation opens the intended pages. | Pending |
| TC-32 | Test browser compatibility | The website works in Edge and Chrome. | Pending |

### Additional checks on the repaired copy

Qt WebEngine 5.15.2 (Chromium 83), Linux, local files. These checks do not replace the planned Edge and Chrome tests.

| Test | Observed result | Status |
|---|---|---|
| Open the 4 featured links, 8 Explore cards, 6 saved cards and 8 unfiltered recommendations | All 26 loaded the expected activity name, photo, location, type and price. | Pass |
| Open Home using the header logo on each page | All 6 returned to index.html. | Pass |
| Check the gallery and controls | The gallery appeared only for hiking. The first thumbnail, date selection and temporary favorite control responded. | Pass |
| Check local resources | Local paths resolved. CSS and images matched the uploaded archive byte for byte. | Pass |

## 5. Identified Issues and Corrections

| Issue | Correction |
|-------|------------|
| JavaScript file was outside the project folder. | The file was moved into the correct folder. |
| Featured activity images had different dimensions. | Image dimensions were standardized using CSS. |
| Preference cards had inconsistent heights. | Card and icon heights were adjusted. |
| Explore cards had responsive alignment issues. | Responsive CSS rules were adjusted. |
| Some interactive controls were inactive. | JavaScript functions were added. |

## 6. Remaining Limitations

- Favorite activities are not permanently stored.
- Favorite selections are not shared between pages.
- The contact form does not send real emails.
- The website does not use a backend or database.
- Search supports exact names and predefined keywords.
- One shared details page covers all eight activities. Only Hiking Adventure has a thumbnail gallery.
- Internet access is required to load Google Fonts.

## 7. Conclusion

The website includes six HTML pages, a shared CSS file,
a shared JavaScript file, and supporting image resources.

Interactive features have been implemented for activity discovery,
recommendations, image selection, favorites, and contact form
validation.

The remaining test cases will be completed during the final
verification process.