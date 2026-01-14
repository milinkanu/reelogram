import { Connection } from "mongoose";

declare global {
    var mongoose: {
        conn: Connection | null //already connected to db ot not
        promise: Promise <Connection> | null //connecting to db or not
    };
}

export {}