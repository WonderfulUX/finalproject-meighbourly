# Neighbourly project

This project is a local platform showing the events board for a community centre.

## Get started 
1. Open your terminal in a folder of your choice and clone the project with the command
> git clone https://github.com/WonderfulUX/finalproject-meighbourly.git

2. Get inside of the project folder
> cd finalproject-meighbourly

3. Open the website with the live server extension
> cd finalproject-meighbourly

> [!NOTE]  
> If yoy don't have the Live server extension installed in your VS Code, download it here: [Live server extension link for VS Code](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer).

## Actual core vitals of the website 
### Before the fixes
This is the result of the lighthouse audit observed 
at commit :

| Metric         | Lighthouse    |
| -------------  |:-------------:|
| Performance    | 81            |
| Accessibilty   | 56            |
| Best practices | 73            |
| SEO            | 82            |

### After the fixes
This is the result of the lighthouse audit observed 
at commit :

| Metric         | Lighthouse    |
| -------------  |:-------------:|
| Performance    | 98            |
| Accessibilty   | 100           |
| Best practices | 96            |
| SEO            | 100           |


## Decision log
+ Separate the main js file into 3, the app.js showing the main events and actions, the logic.js showing more complex logic for actions that require UI rerendering, and the uilityFnc.js that has all the remaining functions
+ Create an app ready to use with an improve visual and a real app logic showing empty states, rerendering UI accordingly,  

## Challenges & solutions
+ Moving all unnecessary functions to the utility function got me to be mindful of the execution workflow. The async functions could not be in the utility document, also I had to change the functions definitions to have all my functions working properly. After moving evrything there was a lot of things not working anymore so I went step by step to debug and fix everything
+ I came across an issue that prevent js code to inject untrusted HTML via the innerHTML property. I couldn't understand right away how to use this new feature so I created a dedicated function to dynamically update card image src attribute as a workaround
+ I implemented more functions to improve the js logic readability.