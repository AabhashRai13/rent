var mongoose = require('mongoose');
var herosSchema = require('./heros.model');

herosSchema.statics = {
    create : function(data) {
        var hero = new this(data);
        return hero.save();
    },

    get: function(query) {
        return this.find(query);
    },

    getByName: function(query) {
        return this.find(query);
    },

    update: function(query, updateData) {
        return this.findOneAndUpdate(query, {$set: updateData},{returnDocument: 'after'});
    },

    delete: function(query) {
        return this.findOneAndDelete(query);
    }
}

var herosModel = mongoose.model('Raja', herosSchema);
module.exports = herosModel;
