package com.circadle.model

data class AnimalPhoto(
    val imageUrl: String,
    val credit: PhotoCredit,
)

data class PhotoCredit(
    val photographer: String,
    val license: String,
    val sourceUrl: String
)
