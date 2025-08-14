export default function Animation (){
 return(
<div>
    <motion.h1>
        initial={{
            opcity:0
        }}
        animate={{
            opacity:1
        }}
        transition={{
            delay:0.4, duration:0.6
        }}
    </motion.h1>
</div>
 )
}