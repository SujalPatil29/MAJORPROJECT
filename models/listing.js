// import { sampleListings } from '../init/data.js';

const mongoose = require('mongoose');
const review = require('./review');
const Schema = mongoose.Schema;
const Review = require('./review.js');

const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    images: {
        type: String,
        default: "https://plus.unsplash.com/premium_photo-1682285210821-5d1b5a406b97?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        // default: sampleListings[0].image.url,
        set: (v) =>
            v === "" ? sampleListings.map : v,
    },
    // images: {
    //     type: String,
    //     default: "https://your-default-image-url.com",
    //     set: (v) => v === "" ? "https://your-default-image-url.com" : v,
    // },

    price: {
        type: Number,
    },
    location: {
        type: String,
    },
    country: {
        type: String,
    },
    reviews: [{
        type: Schema.Types.ObjectId,
        ref: 'Review',
    }],
    owner: {
        type: Schema.Types.ObjectId,
        ref: 'User',
    },
});

listingSchema.post('findOneAndDelete', async (listing) => {
    if (listing) {
        await Review.deleteMany({ _id: { $in: listing.reviews } });
    }
});

const Listing = mongoose.model('Listing', listingSchema);
module.exports = Listing;
