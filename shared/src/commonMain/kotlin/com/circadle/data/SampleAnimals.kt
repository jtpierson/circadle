package com.circadle.data

import com.circadle.model.ActivityPattern
import com.circadle.model.Animal

private val CREPUSCULAR = ActivityPattern.CREPUSCULAR
private val NOCTURNAL = ActivityPattern.NOCTURNAL
private val DIURNAL = ActivityPattern.DIURNAL

val sampleAnimals = listOf(
    Animal("White-tailed Deer", "White-tailed_deer", setOf(CREPUSCULAR)),
    Animal("Hamster", "Hamster", setOf(CREPUSCULAR, NOCTURNAL)),
    Animal("Chimpanzee", "Chimpanzee", setOf(DIURNAL)),
    Animal("Bearded Dragon", "Bearded_dragon", setOf(DIURNAL)),
    Animal("Lion", "Lion", setOf(CREPUSCULAR, DIURNAL, NOCTURNAL)),
    Animal("Pallas's Cat", "Pallas's_cat", setOf(CREPUSCULAR, DIURNAL)),
    Animal("Raccoon", "Raccoon", setOf(NOCTURNAL)),
    Animal("Aardvark", "Aardvark", setOf(NOCTURNAL)),
    Animal("Fennec fox", "Fennec_fox", setOf(NOCTURNAL)),
    Animal("Meerkat", "Meerkat", setOf(DIURNAL)),
    Animal("Red fox", "Red_fox", setOf(CREPUSCULAR, NOCTURNAL)),
    Animal("Barn owl", "Barn_owl", setOf(NOCTURNAL)),
    Animal("Bald eagle", "Bald_eagle", setOf(DIURNAL)),
    )