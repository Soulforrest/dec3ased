export function moveTowards(currentPosition, destinationPosition, speed) {
    let distanceToTravelX = destinationPosition.x - currentPosition.x;
    let distanceToTravelY = destinationPosition.y - currentPosition.y;

    let distance = Math.sqrt(distanceToTravelX**2 + distanceToTravelY**2);

    if(distance <= speed) {
        //done
        currentPosition.x = destinationPosition.x;
        currentPosition.y = destinationPosition.y;

    } else {
        let normalisedX = distanceToTravelX / distance;
        let normalisedY = distanceToTravelY / distance;

        currentPosition.x += normalisedX * speed;
        currentPosition.y += normalisedY * speed;

        distanceToTravelX = destinationPosition.x - currentPosition.x;
        distanceToTravelY = destinationPosition.y - currentPosition.y;

        distance = Math.sqrt(distanceToTravelX**2 + distanceToTravelY**2);
    }
    
    return distance;
}