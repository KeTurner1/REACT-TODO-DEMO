import { Coach } from "./Coach";
import { CricketCoach } from "./CricketCoach";
import { GolfCoach } from "./GolfCoach";

let myCricketCoach: CricketCoach = new CricketCoach();
let myGolfCoach: GolfCoach = new GolfCoach();

let theCoaches: Coach[] = [myCricketCoach, myGolfCoach];

for (let tempCoach of theCoaches) {
  console.log(tempCoach.getDailyWorkout());
}
