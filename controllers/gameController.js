const express = require("express")
const router = express.Router()
const Game = require("../models/game.js");


router.get('/', async (req, res) => {
    const allGames = await Game.find();
    console.log(allGames)
 res.render('games/index.ejs', { games: allGames });
})

router.get('/new', (req, res) => {
    res.render('games/new.ejs')
})


router.get('/:gameId', async (req, res) => {
    	const foundGame = await Game.findById(req.params.gameId);
		res.render('games/show.ejs', { game: foundGame });
});

router.post('/', async (req, res) => {
    await Game.create(req.body)
    res.redirect('/games')
})

router.delete('/:gameId', async (req, res) => {
await Game.findByIdAndDelete(req.params.gameId);
	res.redirect('/games');
});

// GET /businesses/:id/edit
router.get('/:gameId/edit', async (req, res) => {
	const foundGame = await Game.findById(req.params.gameId);
	console.log(foundGame);
	res.render('games/edit.ejs', { game: foundGame });
});

// PUT /businesses/:id
router.put('/:gameId', async (req, res) => {
	await Game.findByIdAndUpdate(req.params.gameId, req.body)
	res.redirect(`/games/${req.params.gameId}`)
})



module.exports = router