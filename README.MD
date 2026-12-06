
## App Idea
**Expense and Income Manager**. It has 2 categories - Income and Expense, and a dollar amount. The Total button adds everything up and tells the user how much surplus or deficit they have.

### Required features used
- **List view:** a `SectionList` on the Home screen, grouped under an **Income** header and an **Expense** header.
- **More than one screen, with navigation:** Login, Home, Add and Edit screens, connected with a React Navigation Stack Navigator.
- **Add items:** the Add screen has Name and Amount text boxes and a Picker to choose Income or Expense.
- **Edit items:** tapping an item on the Home screen opens the Edit screen, where the name and amount can be changed and saved.
- **Remove items:** the Delete button on the Edit screen removes the item.
- **Summary button:** the **Total Income/Expense** alert button in the Home screen shows the calculated total income, total expense, and whether there is a surplus or a deficit.
- **StyleSheets and flexbox:** used to style the screens and lay out the Save/Delete buttons side by side.

### Additional features
- **Login screen:** the user must enter the correct email and password before reaching the Home screen. Wrong details show an error message.
- **SectionList grouping:** items are grouped by Income and Expense, with a coloured header for each section.
- **Data persistence (AsyncStorage):** the list is saved on the device, so items are still there after the app is closed and reopened.
- **Delete confirmation:** an "Are you sure?" alert (Yes/No) appears before an item is deleted. The Delete button is red.
- **Background image:** the same background picture is used on every screen. It is loaded from the internet.
- The Amount field should contain a number. Leaving it empty or typing letters will cause an error when the Total button is pressed.
### Data structure
The list is an array of two sections. Each section has a `title`, a `bgcolor` and a `data` array of items:

```js
const datasource = [
    {data:[ {key:'Allowance', amount:'10.5'} ], title:"Income", bgcolor:"lightgreen"},
    {data:[ {key:'Lunch', amount:'5.5'}, {key:'Movie', amount:'11.5'} ], title:"Expense", bgcolor:"lightpink"},
];
```
### Screens and files

| File | Purpose |
|---|---|
| `App.js` | Entry point. Shows the navigation. |
| `Navigation.js` | Stack Navigator with the Login, Home, Add and Edit screens. |
| `Data.js` | Starting list of income and expenses (used on the first run). |
| `Login.js` | Checks the email and password, then goes to Home. |
| `Home.js` | Shows the SectionList, the Add button and the Total button. Loads saved data. |
| `Add.js` | Adds a new item to the correct section and saves the list. |
| `Edit.js` | Edits or deletes an item and saves the list. |

## Technologies and Packages

- React Native with Expo
- `@react-navigation/native` and `@react-navigation/native-stack`
- `react-native-screens` and `react-native-safe-area-context`
- `@react-native-picker/picker`
- `@react-native-async-storage/async-storage`

Recording Presentation Link: https://drive.google.com/file/d/1nWyFPSyxoao9kb5GqDMrJAhrC5ZKC_xi/view?usp=sharing
