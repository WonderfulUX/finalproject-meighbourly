# Neighbourly project

This project is a local platform showing the events board for a community centre.

## Get started 
1. Clone the project with the command
> git clone https://github.com/WonderfulUX/finalproject-meighbourly.git

2. Get inside of the project folder
> cd finalproject-meighbourly

3. Open the websit with the live server extension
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
| Performance    | 97            |
| Accessibilty   | 94            |
| Best practices | 96            |
| SEO            | 91            |


## Decision log
+ Add all utilities functions in a /utilities/utilityFnc.js file
+ Improve the js logic to get an intuitive experience setting up other variables in the localStorage like firstConnect and userAvailableEvents
+ Improve the visual look of the app 

## Challenges & solutions
+ Moving all unnecessary functions to the utility function got me to be mindful of the execution workflow. The async functions could not be in the utility document, also I had to change the functions definitions to have all my functions working properly. After moving evrything there was a lot of things not working anymore so I went step by step to debug and fix everything
+ I came across an issue that prevent js code to inject untrusted HTML via the innerHTML property. I couldn't understand right away how to use this new feature so I created a dedicated function to dynamically update card image src attribute as a workaround
+ Also, the sequence of events, since the interface could be very interactive, adding and removing rsvps, with rerendering of the UI, the JS code could be optimized even more to have a clear vision of whatit's doing