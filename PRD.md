# Checklist: Code-a-Cuisine

You are developing a smart web application with AI automation that automatically generates matching recipes based on your existing ingredients. Your app helps hobby chefs and roommates reduce food waste while cooking varied and healthy meals. All generated recipe ideas are viewable by others via the library.

---

## 1. General Requirements

- [ ] **GitHub Repository:** Link to the Git repo is included with a [README.md](http://README.md)
- [ ] **Semantic HTML:** Correct HTML5 structure without "div soup"
- [ ] **Font-Size Standards:** Minimum 16px, small print not below 14px
- [ ] **Tech Stack:** Use **NextJS** and **Tailwind** for the frontend implementation
- [ ] **JSDoc Documentation:** All functions are documented
- [ ] **Database:** All generated recipes are stored in **Supabase**

## 2. n8n-Specific Requirements

- [ ] **Git Integration:** n8n project is checked into GIT
- [ ] **Maintainability:** Meaningful node names and descriptions for better maintenance
- [ ] **Error Handling:** Integrate error handling and logging in n8n workflows (e.g., Error Triggers and email notifications)
- [ ] **Quota & Rate Limiting:** Design n8n workflows to complement frontend validation and act as a "cost airbag"
- [ ] **Data Validation:** Re-validate input data from NextJS within the n8n workflow to prevent malfunctions
- [ ] **Efficient Data Transfer:** Clearly defined JSON structures between NextJS and n8n (e.g., for ingredient lists, user parameters, etc.)

## 3. User Experience & Responsive Design

- [ ] The application works on Desktop, Tablet, and Smartphone
- [ ] Optimized for touch interaction
- [ ] Recipe charts/data are clearly legible even on small screens
- [ ] Loading times during recipe generation are bridged with engaging UI (e.g., loaders/skeletons)

## 4. Git Workflow

- [ ] Use GitHub from the start (it's your professional calling card!)
- [ ] Commit after every coding session
- [ ] Use clear, descriptive commit messages
- [ ] Use a `.gitignore` file to exclude unnecessary files
- [ ] Keep the repository up-to-date and well-maintained

---

## 5. Functionalities - User Stories (WIP)

### **Recipe Generation**

#### **User Story 1: Ingredient Input**

**As a user, I want to enter my available ingredients so the system can suggest matching recipes.**

- [ ] Input ingredients via a search field (optional autocomplete)
- [ ] Specify quantities for each ingredient (grams, pieces, liters, etc.)
- [ ] Ability to remove ingredients
- [ ] Overview display of all entered ingredients
- [ ] Minimum of 1 ingredient must be entered

#### **User Story 2: Serving Size**

**As a user, I want to specify the number of servings so that recipes are scaled accordingly.**

- [ ] Select serving size (1–12 people)
- [ ] System automatically adjusts all quantities based on the serving count
- [ ] Default setting is 2 servings

#### **User Story 3: Time Constraints**

**As a user, I want to specify my available time and desired complexity to receive feasible recipes.**

- [ ] Choose between time categories: "Quick (up to 20 min)", "Medium (20–45 min)", "Elaborate (45+ min)"

#### **User Story 4: Cooking Style Selection**

**As a user, I want to choose a preferred cooking style so that recipes match my taste.**

- [ ] Options: German, Italian, Japanese, Indian, Gourmet/Fine Dining
- [ ] "Fusion" option for an international mix
- [ ] System accounts for typical spices and preparation methods of the chosen style

#### **User Story 5: Dietary Settings**

**As a user, I want to state my dietary preferences to receive only suitable recipes.**

- [ ] Options: Vegetarian, Vegan, Keto, No restrictions
- [ ] System automatically excludes unsuitable ingredients and recipes

#### **User Story 6: Number of Cooks**

**As a user, I want to specify how many people are helping so I get an optimized distribution of tasks.**

- [ ] Specify number of cooks (1–3 people)
- [ ] System divides tasks accordingly
- [ ] Suggests parallel steps when multiple cooks are involved

#### **User Story 7: Receive Recipe Suggestions**

**As a user, I want to receive three matching recipe suggestions to choose from.**

- [ ] System generates exactly 3 different suggestions
- [ ] Each suggestion uses at least 70% of the specified ingredients
- [ ] Suggestions vary in preparation method or flavor profile
- [ ] Missing ingredients are clearly marked (max. 3 additional basic ingredients allowed)

#### **User Story 8: Optimized Preparation Instructions**

**As a user, I want a chronological, workflow-optimized guide to cook efficiently.**

- [ ] Steps are chronological and logically structured
- [ ] Parallel steps are clearly highlighted
- [ ] Waiting times (e.g., oven time) are utilized for other prep work
- [ ] Each step includes a time estimate
- [ ] Instructions are understandable for beginners

#### **User Story 9: Task Distribution for Multiple Cooks**

**As a user with helpers, I want a clear division of labor so everyone knows what to do.**

- [ ] Each person has their own To-Do list with assigned steps
- [ ] Tasks are clearly separated by person

#### **User Story 10: Nutritional Analysis**

**As a user, I want detailed nutritional information to make conscious dietary choices.**

- [ ] Calories per serving are displayed
- [ ] Macronutrients (Protein, Carbs, Fat) in grams and percentages
- [ ] Values available per serving and for the total recipe

#### **User Story 11: IP-Based Quota Management**

**As an admin, I want to implement an IP-based quota system to control usage and limit costs.**
**As a user, I want to be transparently informed about my available usage.**

- [ ] Quota tracked per IP address and date (3 recipes per IP per day)
- [ ] System-wide quota capped at 12 recipes per day (visibility of remaining quota)
- [ ] IP address captured and validated with every request
- [ ] Rate limiting via n8n as a backup "cost airbag"
- [ ] Shared IPs (e.g., office networks) share the 3-recipe
