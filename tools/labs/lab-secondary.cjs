'use strict'
const grades = {7:require('./lab-s7.cjs'),8:require('./lab-s8.cjs'),9:require('./lab-s9.cjs')}
module.exports = function(grade, index, id) {
  const lessons = grades[grade]
  const lesson = lessons?.[id ?? Object.keys(lessons)[index]]
  if (!lesson) throw new RangeError('Unknown secondary lesson '+grade+' '+index+' '+id)
  return lesson()
}
