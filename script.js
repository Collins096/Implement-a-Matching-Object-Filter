function whatIsInAName(collection, source) {
    const keys = Object.keys(source);
  
    return collection.filter(obj => {
      return keys.every(key => {
        return obj.hasOwnProperty(key) && obj[key] === source[key];
      });
    });
  }