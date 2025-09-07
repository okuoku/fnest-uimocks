import { Button } from "fluentui";
import { h } from "preact";
import { sicon } from "./simple_icons.mjs";

export function test_component(props){
    const si = sicon({size: 48, color: "#ccc", icon: "github"});
    return h(Button, null, [si, "Hello!"]);
}
