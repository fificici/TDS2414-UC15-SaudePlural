import React from "react"
import { Image, StyleSheet } from "react-native"

type ProjectImageProps = {
    
}

const ProjectImage: React.FC<ProjectImageProps> = ({ }) => {
    return <Image source = {require("../../assets/images/SaudePlural.png")} style = { styles.image }/>
}

const styles = StyleSheet.create({
    image: {
        width: 200,
        height: 200,
        borderRadius: 5,
        margin: 10
    }
})

export default ProjectImage