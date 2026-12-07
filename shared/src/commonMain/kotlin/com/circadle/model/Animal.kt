package com.circadle.model

data class Animal(
    val name: String,
    val wikiTitle: String,
    // to be used for the hard mode
    val patterns: Set<ActivityPattern>,
) {
    // Animal must have a pattern and it's not really an animal for the game
    init {
        require(patterns.isNotEmpty()) {"$name has no activity patterns"}
    }
}
