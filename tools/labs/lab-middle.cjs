'use strict';
const grades = { 4: require('./lab-m4.cjs'), 5: require('./lab-m5.cjs'), 6: require('./lab-m6.cjs') };
module.exports = function(grade,index,id) {
  return grades[grade](index);
};
