const EventEmitter = require('events');
const emitter = new EventEmitter();

const student = (time) => {
  console.log(`time is ${time}: Student should visit their classes`);
};

emitter.on("bellRing", student)
// emitter.on("bellRing", () => {
//   console.log("Teacher should start teaching");
// });

// emitter.on("bellRing", () => {
//   console.log("Security closes the gate");
// });

emitter.emit("bellRing", "7:00 am");
emitter.off("bellRing", student);
emitter.emit("bellRing", "7:00 am");