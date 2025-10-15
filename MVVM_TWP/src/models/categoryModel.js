 /**
  *
  * @param {string} name
  * @param {string} description
  * @returns category object
  */
export function createcategory(name, description ){


    return {
      name,
      description,
    }
}


export function updatecategory(name, description, thisCategory){

    thisCategory.name = name ?? thisCategory.name;
    thisCategory.description = description ?? thisCategory.description;

     return thisCategory;
}

