var Heros = require('./heros.dao');

function sendErrorTo(res) {
    return function (err) {
        res.json({
            error : err
        })
    }
}

function heroFrom(body) {
    return {
        name: body.name,
        description: body.description
    }
}

exports.createHero = function (req, res, next) {
    Heros.create(heroFrom(req.body)).then(function() {
        res.json({
            message : "Hero created successfully"
        })
    }).catch(sendErrorTo(res))
}

exports.getHeros = function(req, res, next) {
    Heros.get({}).then(function(heros) {
        res.json({
            heros: heros
        })
    }).catch(sendErrorTo(res))
}

exports.getHero = function(req, res, next) {
    Heros.get({name: req.params.name}).then(function(heros) {
        res.json({
            heros: heros
        })
    }).catch(sendErrorTo(res))
}

exports.updateHero = function(req, res, next) {
    Heros.update({_id: req.params.id}, heroFrom(req.body)).then(function() {
        res.json({
            message : "Hero updated successfully"
        })
    }).catch(sendErrorTo(res))
}

exports.removeHero = function(req, res, next) {
    Heros.delete({_id: req.params.id}).then(function() {
        res.json({
            message : "Hero deleted successfully"
        })
    }).catch(sendErrorTo(res))
}
