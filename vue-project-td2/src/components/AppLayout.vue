<template>
    <header style="border: solid red">
        <slot name="header"></slot>
    </header>

    <main style="border: solid blue">
        <slot></slot>
    </main>

    <footer style="border: solid green">
        <slot name="footer"></slot>
    </footer>
</template>