export const nora = {
    id: 'nora',
    name: 'Nora',
    dialogue: [
        {
            text:   `Looks like you fell asleep. And a Craw has stolen your satchel./` +
                    `You're not goin' to be able to carry much now./` +
                    `Craws are such menaces, don't you think?/` + 
                    `They've ravaged our crops and broken our fences too many times - /` + 
                    `one even stole the Apple Pie I made./`+ 
                    `If you can gather me some apples from the woods I can make another./` +
                    `As a reward I'll give you my enchanted satchel - I don't need it anymore.`,
            breaks: [2,5,7],
            spoken: false
        }
    ],
    fillStyle: '#ADD'
}

export function dialogue(id) {
    return nora.dialogue[id].text.split("/");
}