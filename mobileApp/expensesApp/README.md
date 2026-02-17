## ---------- setup project ----
1) to install hte expo react native project: npx create-expo-app@latest
2) then reset the application 
3) then install the expo router to nativegate : npx expo install expo-router react-native-safe-area-context react-native-screens expo-linking expo-constants expo-status-bar
4) and we can follow the instaction which is align in the website: https://docs.expo.dev/router/installation/
5) now we need to setup the entry point of application for router: 
6) ![alt text](image.png)
7) ![alt text](image-1.png)
8) to start the application : npm run start 
9) then install the  asyncStorage : npx expo install @react-native-async-storage/async-storage
10) ![alt text](image-2.png)
11) now we have design basic home page after this we are going to setpu the authetication provider service which is kinde 

### ------------- kinde ( https://www.kinde.com/) -----------
1) https://www.kinde.com/
2) ![alt text](image-3.png)
3) ones after login 
4) ![alt text](image-4.png)
5) ![alt text](image-5.png)
6) ![alt text](image-6.png)
10) ![alt text](image-9.png)
11) ![alt text](image-10.png)
12) now we need to add urls 
13) ![alt text](image-11.png)
Based on your Expo development server output, here are the URLs you should add to Kinde:



## ========= setup for supabase for database backend =========
1) got to : https://supabase.com/
2) ![alt text](image-14.png)
3) and create aproject 
4) ![alt text](image-15.png)
5) the create a table with columns and valus 
![alt text](image-16.png)
6) ![alt text](image-17.png)
7) ![alt text](image-18.png)
8) ![alt text](image-19.png)
9) ![alt text](image-20.png)
10) now configure this to application 
11) ![alt text](image-21.png)
12) ![alt text](image-22.png)
13) ![alt text](image-23.png)
14) ![alt text](image-24.png)
15) ![alt text](image-25.png)
16) now run the application you will get data as empty beacuse superbase using its own authemtication and we have used the kinde one so we need to disalbe superbase authication 
17) ![alt text](image-26.png)
18) ![alt text](image-27.png)
19) ![alt text](image-28.png)
20) ![alt text](image-29.png)
21) ![alt text](image-30.png)
22) ![alt text](image-31.png)
23) ![alt text](image-32.png)

## ========== Home Screen (Donut Chart) ===
1) to create donut chart we are going to use the react-native-piechart from npm
2) https://www.npmjs.com/package/react-native-pie-chart
3) commnad: npm i react-native-pie-chart
4) ![alt text](image-33.png)
5) create a componnet and render there
6) ![alt text](image-34.png)
7) ![alt text](image-35.png)
8) now we need to modify hte default chart to based on our required
9)  ![alt text](image-36.png)


# =====  Google font (App Font) ====
1) till now we are using basic fonts so but if you want to use the google fonts we can 
2) ![alt text](image-37.png)
3) search a particular fonts 
4) ![alt text](image-38.png)
5) ![alt text](image-39.png)
6) ![alt text](image-40.png)
7) ![alt text](image-41.png)
8) so if you want to use custom font in expo then we need to follow some steps which is given in expo doc 
9) https://docs.expo.dev/develop/user-interface/fonts/
10) ![alt text](image-42.png)
11) ![alt text](image-43.png)
12) command: npx expo install expo-font
13) ![alt text](image-44.png)
14) commnad: npx expo install expo-font expo-splash-screen
15) ![alt text](image-45.png)
16) ![alt text](image-46.png)

## ============ Add New Category/Budget ==========
1) ![alt text](image-47.png)
2) ![alt text](image-48.png)
3) ![alt text](image-49.png)
4) 

## ========= Display Category on Home Screen ====
1) so to store the type of category we need to create separete table into superbase 
2) ![alt text](image-50.png)
3) ![alt text](image-51.png)
4) ![alt text](image-52.png)
5) ![alt text](image-53.png)
6) ![alt text](image-54.png)
7) ![alt text](image-55.png)
8) ![alt text](image-56.png)
9) ![alt text](image-57.png)
10) ![alt text](image-58.png)
11) ![alt text](image-59.png)
12) ![alt text](image-60.png)
13) ![alt text](image-61.png)
14) ![alt text](image-62.png)
15) ![alt text](image-63.png)
16) ![alt text](image-64.png)
17) ![alt text](image-65.png)
18) ![alt text](image-66.png)
19) ![alt text](image-67.png)
20) ![alt text](image-68.png)

## ============ Add New Category Item =======
1) npm install base64-arraybuffer
2) npx expo install expo-image-picker
3) to store the image on the supabse we need to create a bucket into it 
4) ![alt text](image-69.png)
5) ![alt text](image-70.png)
6) ![alt text](image-71.png)
7) ![alt text](image-72.png)
8) to get the url:
9) ![alt text](image-73.png)
10) ![alt text](image-74.png)
11) chnage the policies to access 
12) ![alt text](image-75.png)
13) ![alt text](image-76.png)
14) ![alt text](image-77.png)
15) ![alt text](image-78.png)
16) ![alt text](image-79.png)
17) ![alt text](image-80.png)
18) ![alt text](image-81.png)
19) ![alt text](image-82.png)
20) ![alt text](image-83.png)
21) ![alt text](image-84.png)

## ============= Update Donut Chart  =========
1) ![alt text](image-85.png)




