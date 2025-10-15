

/**
 * **Transform a default date time format in a human readable format**
 * @param {DateTimeFormat} date
 * @returns
 */
export function getFullDate(date) {
    // Convert if date doesn't have the good format
    if (date){

      const dateObj = typeof date === 'string' ? new Date(date) : date;

      // Check if date is valid
      if (isNaN(dateObj.getTime())) {
        throw new Error('Invalid date');
    }

    const options = {
        weekday: "long",
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      };
      return new Intl.DateTimeFormat('en-GB', options).format(dateObj);
    } else{
      return null;
    }
}

