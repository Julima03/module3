if (0) console.log('#1 zero is true') // 0 is false; will not print
if ("0") console.log('#2 zero is true') // it's a non empty string so it's true; it'll print
if (null) console.log('null is true') // null is false; will not print
if (-1) console.log('negative is true') // true; will print
if (1) console.log('positive is true') // it's a non zero number; will print