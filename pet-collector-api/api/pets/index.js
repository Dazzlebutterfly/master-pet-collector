import express from 'express';
import Pet from './petModel';
import asyncHandler from 'express-async-handler';

const router = express.Router(); // eslint-disable-line

// Get all pets
router.get('/', async (req, res) => {
    const pets = await Pet.find().populate('userId', 'username');
    res.status(200).json(pets);
});

// create a pet
router.post('/', asyncHandler(async (req, res) => {
    const pet = await Pet(req.body).save();
    res.status(201).json(pet);
}));

// Update pet
router.put('/:id', async (req, res) => {
    if (req.body._id) delete req.body._id;
    const result = await Pet.updateOne({
        _id: req.params.id,
    }, req.body);
    if (result.matchedCount) {
        res.status(200).json({ code:200, msg: 'Your pet was updated successfully' });
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find the pet you were looking for' });
    }
});

// delete pet
router.delete('/:id', async (req, res) => {
    const result = await Pet.deleteOne({
        _id: req.params.id,
    });
    if (result.deletedCount) {
        res.status(204).json();
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find the pet you were looking for' });
    }
});

// Get a user's pet collection
router.get('/user/:uid', async (req, res) => {
    const pets = await Pet.find({ userId: `${req.params.uid}`});
    res.status(200).json(pets);
});

export default router;