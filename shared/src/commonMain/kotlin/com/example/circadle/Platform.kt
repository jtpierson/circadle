package com.example.circadle

interface Platform {
    val name: String
}

expect fun getPlatform(): Platform
