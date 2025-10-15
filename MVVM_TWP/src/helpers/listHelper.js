



/**
 * **Checks if an element exists in a list**
 * @param {string} id
 * @returns an array of the element and the position at which it's in the list or false if element is not found
 */
export function exists(id, list){

  if (id != null && list != null && list.length > 0){

    let foundAt = -1;
    for(let item of list){

      foundAt++;
      if (item.id === id) return [item, foundAt];
    }
    return false;

  } else {
    return false;
  }
}




/**
 * Chooses a value in the provided list and returns it
 * @param {Array} list
 * @param {*} fallbackValue
 * @returns a random value picked from the list
 */
export function getRandomValue(list, fallbackValue = null) {
  if (list) {
    const randIndex = Math.floor((Math.random() * list.length))
    return list[randIndex];
  }
  return fallbackValue;
}
