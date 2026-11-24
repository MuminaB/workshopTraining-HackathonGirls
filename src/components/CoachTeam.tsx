import { site } from "@/config/site";
import PeopleGrid from "./PeopleGrid";

export default function CoachTeam() {
  return <PeopleGrid id="coach-team" title="Meet Our Coaches" people={site.coaches} />;
}
