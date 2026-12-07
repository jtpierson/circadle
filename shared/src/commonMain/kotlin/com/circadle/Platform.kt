package com.circadle

interface Platform {
    val name: String
}

expect fun getPlatform(): Platform
