import { h } from "preact";

export function sicon({
                      size = 24,
                      color = "#b00",
                      icon,
                      ...rest
} = {}){
    const uri = 
        `https://cdn.jsdelivr.net/npm/simple-icons@v15/icons/${icon}.svg`;

    const styles = {
        width: size,
        height: size,
        display: "inline-block",
        backgroundColor: color,
        maskImage: `url("${uri}")`,
        maskRepeat: "no-repeat",
        maskPosition: "center",
        maskSize: "contain"
    };

    // FIXME: Fill ARIA attributes
    return h("span", {"aria-hidden": true, style: styles});
}
