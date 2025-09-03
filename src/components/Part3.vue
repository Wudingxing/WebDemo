<template>
<div class="a">
        <div class="b">
            <div class="c" style="--i:-2 "></div>
            <div class="d" style="--i:2; cursor: pointer;" @click=""></div>
            <div class="e" style="--i:4; cursor: pointer;" @click=""></div>
			<div class="f" style="--i:6; cursor: pointer;" @click=""></div>
			<div class="g" style="--i:8; cursor: pointer;" @click=""></div>
			<div class="h" style="--i:10; cursor: pointer;" @click=""></div>
			<div class="aa" style="--i:12; cursor: pointer;" @click=""></div>
			<div class="ab" style="--i:14; cursor: pointer;" @click=""></div>
			<div class="ac" style="--i:16; cursor: pointer;" @click=""></div>
			<div class="ad" style="--i:18; cursor: pointer;" @click=""></div>
        </div>
    </div>
</template>

<script>

export default {
	
	methods:{
		
		
		
	}
}


</script>

<style>

        .a{
            position: relative;
            perspective: 1600px;
            top: 300px;
            display: flex;
            justify-content: center;
            align-items: center;
        }
        .b{
            width: 400px;
            height: 250px;
            position: absolute;
            transform-style: preserve-3d;
            animation: a 25s infinite cubic-bezier(.7,0,.17,1);
        }
        .b div{
            position: absolute;
            background-size: cover;
            opacity: .9;
            width: 500px;
            height: 600px;
            transform: rotateY(calc(var(--i)*40deg)) translateZ(710px);
        }
        @keyframes a{
            0%{
                transform: translateZ(-150px) rotateY(0);
            }
            10%{
                transform: translateZ(-300px) rotateY(36deg);
            }
            20%{
                transform: translateZ(-150px) rotateY(72deg);
            }
            30%{
                transform: translateZ(-300px) rotateY(108deg);
            }
			40%{
			    transform: translateZ(-150px) rotateY(144deg);
			}
			50%{
			    transform: translateZ(-300px) rotateY(180deg);
			}
			60%{
			    transform: translateZ(-150px) rotateY(216deg);
			}
			70%{
			    transform: translateZ(-300px) rotateY(252deg);
			}
			80%{
			    transform: translateZ(-150px) rotateY(288deg);
			}
			90%{
			    transform: translateZ(-300px) rotateY(324deg);
			}
			100%{
			    transform: translateZ(-150px) rotateY(360deg);
			}
        }
        .c{
            background-image: url("../assets/images/zl1.jpg");
        }
        .d{
            background-image: url("../assets/images/zl2.jpg");
        }
        .e{
            background-image: url("../assets/images/zl3.jpg");
        }
		.f{
		    background-image: url("../assets/images/zl4.jpg");
		}
		.g{
		    background-image: url("../assets/images/333.jpg");
		}
		.h{
		    background-image: url("../assets/images/bike.jpg");
		}
		.aa{
		    background-image: url("../assets/images/ae.jpg");
		}
		.ab{
		    background-image: url("../assets/images/train.jpg");
		}
		.ac{
		    background-image: url("../assets/images/24.jpg");
		}
		.ad{
		    background-image: url("../assets/images/man2.jpg");
		}
		
		
</style>