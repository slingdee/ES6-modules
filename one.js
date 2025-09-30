 const myGreeting = "Hello Johnte";
 const hisGreting = "Hello Davie";

//exporting ,multiple named values
export {myGreeting, hisGreting};

//A file can only have one default export
export default "Yoooh";

export const farewellString = "Bye bye Odinite!"

export const greeting = (() => {
   const greetingString = "Hello Odinite!"
   return greetingString;
})();
