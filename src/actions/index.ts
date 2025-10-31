import { getAvailabilityById } from "./places/get-availability-by-id.action";
import { getPlaceById } from "./places/get-place-by-id.action";
import { getPlaces } from "./places/get-places.action";

export const server = {
    getPlaces,
    getPlaceById,
    getAvailabilityById
};