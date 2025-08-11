import { Resources } from "../Helpers/Resources";

const resource = new Resources();

export const mapItems = [
    {
        id: 'axe',
        x: 1,
        y: 1,
        width: 16,
        height: 16,
        resource: resource.images.axe
    },
    {
        id: 'apple',
        x: 5,
        y: 5,
        width: 16,
        height: 16,
        resource: resource.images.apple
    },
    {
        id: 'tree',
        x: 0,
        y: 0,
        width: 16,
        height: 32,
        resource: resource.images.tree
    }
];