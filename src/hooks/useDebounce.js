// function searchEvent(query) {
//   console.log("searching", query);
// }
// function debounce(func, delay) {
//   let timer;
//   return function abc(...args) { //rest operator

import { useEffect } from "react";
import { useState } from "react";

//     clearTimeout(timer);

//     timer = setTimeout(() => {
//       func(...args); //spread operator
//     }, delay);
//   };
// }

// const debounceSearch = debounce(searchEvent, 1000);

// debounceSearch("R");
// debounceSearch("Re");
// debounceSearch("Rea");
// debounceSearch("Reac");
// debounceSearch("React");
// searchEvent("Rea");
// searchEvent("Reac");
// searchEvent("React");



export function useDebounce(value, delay = 350) {
  const [debounceValue, setDebounceValue] = useState(value)

  useEffect(() => {
    let timer = setTimeout(() => {
      setDebounceValue(value)
    }, delay);

    return () => {
      clearTimeout(timer)
    }
  }, [value, delay]);

  return debounceValue;
}