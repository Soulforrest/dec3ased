//Used for Player / Camera / NPC / Enemies
export function calculateDistance(position, destinationPosition, speed) {
    //distance to
    let distanceToX = destinationPosition.x - position.x;
    let distanceToY = destinationPosition.y - position.y;

    //Calculate euclidean distance
    let distance = Math.hypot(distanceToX, distanceToY);

    if(distance <= speed) {
        position.x = destinationPosition.x;
        position.y = destinationPosition.y;
    } else {
        //Normalise
        let normalisedX = distanceToX / distance;
        let normalisedY = distanceToY / distance;

        position.x += normalisedX * speed;
        position.y += normalisedY * speed;

        distanceToX = destinationPosition.x - position.x;
        distanceToY = destinationPosition.y - position.y;

        //Calculate distance
        distance = Math.hypot(distanceToX, distanceToY);
    }

    return distance;
}