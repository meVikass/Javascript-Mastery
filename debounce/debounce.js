const getData = (value) => {
  console.log('Fetching the data from the server.....', value);
};

const debounce = (fn, delay) => {
  let timer;
  return function (value) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      getData(value);
    }, delay);
  };
};

const onSearch = debounce(getData, 500);
