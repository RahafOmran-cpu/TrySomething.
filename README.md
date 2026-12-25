# TrySomething

## Project Description

TrySomething is a website that helps users discover activities and
experiences in Jordan based on their personal interests, hobbies,
budget, location, and preferred activity type.

The website provides personalized recommendations and allows users
to explore different activities through a simple and responsive
interface.

## Project Objectives

- Help users discover new activities and experiences.
- Provide recommendations based on user preferences.
- Allow users to search and filter activities.
- Provide information about activities, locations, and prices.
- Support different screen sizes.

## Technologies Used

- HTML5 – Website structure and content.
- CSS3 – Website styling and responsive design.
- JavaScript – Interactive features and website functionality.
- Google Fonts – Website typography.
- Visual Studio Code – Code editor.

## Website Pages

| Page | File Name | Description |
|------|-----------|-------------|
| Home | index.html | Introduces the website and featured activities. |
| Explore Activities | explore.html | Allows users to search and filter activities. |
| Find Your Experience | Find-experience.html | Provides recommendations based on user preferences. |
| Activity Details | activity-details.html | Displays activity information, images, prices, and available dates. |
| My Favorites | favorites.html | Displays a sample favorites list with removal and undo features. |
| Contact Us | contact.html | Provides a contact form with input validation. |

## Project Structure

TrySomething/
- index.html
- explore.html
- Find-experience.html
- activity-details.html
- favorites.html
- contact.html
- style.css
- script.js
- README.md
- Test_Report.md
- images/

The images folder contains the website logo, activity photographs,
illustrations, and icons.

## Website Features

### Home Page

- Website introduction.
- Featured activities.
- Navigation links.
- How It Works section.

### Explore Activities

- Activity search.
- Category filtering.
- Budget filtering.
- Location filtering.
- Indoor and outdoor activity filtering.
- Interactive favorite hearts.
- View More and View Less buttons.
- No results message.

### Find Your Experience

- Interest selection.
- Hobby selection.
- Budget selection.
- Location selection.
- Experience type selection.
- Personalized activity recommendations.

### Activity Details

- Interactive image gallery.
- Available date selection.
- Activity information.
- Interactive favorite button.

### My Favorites

- Sample favorite activities.
- Remove activities.
- Undo the last removal.
- Favorite activities counter.
- Empty favorites message.

### Contact Us

- Required field validation.
- Email format validation.
- Form completion message.
- Clearing form fields after successful validation.

## Design

### Color Palette

| Color | Hex Code |
|-------|----------|
| Dark Green | #213B0D |
| Olive Green | #647536 |
| Beige | #E8E3CD |
| Gold | #D9A05E |
| Orange | #C77324 |

### Typography

- Playfair Display – Headings.
- Montserrat – Body text, links, and buttons.

## Responsive Design

CSS media queries are used to adapt the website layout to different
screen sizes.

- Desktop – Above 900px.
- Tablet – 481px to 900px.
- Mobile – 480px and below.

## System Requirements

- A modern web browser.
- JavaScript enabled.
- Internet connection for loading Google Fonts.

## How to Run the Project

1. Download the project ZIP file.
2. Extract the ZIP file.
3. Open the extracted project folder.
4. Locate index.html.
5. Double-click index.html to open the website in a browser.
6. Use the navigation links to explore the website.

## Running the Project Using Visual Studio Code

1. Open Visual Studio Code.
2. Select File > Open Folder.
3. Choose the extracted project folder.
4. Open index.html.
5. Open the file in a web browser.

The Live Server extension can also be used to run the website.

## Known Limitations

- The website is a front-end project without a backend or database.
- Favorite selections are temporary and are not synchronized
  between pages.
- The My Favorites page uses sample activities.
- The contact form validates user input without sending real emails.
- Search requires an exact activity name, supported keyword,
  or city name with matching capitalization.
- One details page reads the activity from the URL fragment, such as `#cooking`. Hiking is the default and has four additional gallery photos. The other seven activities use one photo each.
- Activity prices and contact information are for demonstration purposes.
- Google Fonts require an internet connection.

## Testing

The website test cases, results, and remaining limitations are
documented in Test_Report.md.

## Copyright

Copyright © 2026 RahafOmran-cpu. All rights reserved. See [LICENSE.txt](LICENSE.txt).
