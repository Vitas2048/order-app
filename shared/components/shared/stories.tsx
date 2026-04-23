'use client';
import React from "react";
import {Api} from "@/shared/services/api-client";
import {IStory} from "@/shared/services/stories";
import {Container} from "@/shared/components/shared/container";
import {cn} from "@/shared/lib/utils";
import {X} from "lucide-react";
import ReactInstaStories from "react-insta-stories";


interface Props {
    className?: string;
}

export const Stories: React.FC<Props> = ({className}) => {
    const [stories, setStories] = React.useState<IStory[]>([]);
    const [open, setOpen] = React.useState(false);
    const [selectedStory, setSelectedStory] = React.useState<IStory>();
    React.useEffect(() => {
        async function fetchStories() {
            const data = await Api.stories.getAll();
            setStories(data);
        }

        fetchStories();
    }, []);
    const onClickStory = (story: IStory) => {
        setSelectedStory(story);
        if (story.items.length > 0) setOpen(true);

    }
    return (
        <>
            <Container className={cn(className, "flex items-center justify-between gap-1 my-10 bg-black/80")}>
                {
                    stories.length === 0 &&
                    [...Array(6)].map((_, index) => (
                        <div key={index} className="w-[200px] h-[300px] bg-gray-200 rounded-md animate-pulse"></div>
                    ))
                }
                {
                    stories.map((story) => (
                        <img
                            key={story.id}
                            src={story.previewImageUrl}
                            onClick={() => onClickStory(story)}
                            className={"w-[150px] h-[200px] rounded-md cursor-pointer"}
                        />
                    ))
                }
                {
                    open && <div
                        className={"fixed top-0 left-0 w-full h-full bg-black/80 flex items-center justify-center z-50"}>
                        <div className={"relative"} style={{width: 520}}>
                            <button className={"absolute -right-10 -top-5 z-30"} onClick={() => setOpen(false)}>
                                <X className={"absolute top-0 right-0 w-8 h-8 text-white/50"}/>
                            </button>
                            <ReactInstaStories
                                onAllStoriesEnd={() => setOpen(false)}
                                stories={selectedStory?.items.map(((item) => {
                                    return {
                                        url: item.sourceUrl
                                    }
                                })) || []}
                                defaultInterval={3000}
                                width={520}
                                height={800}
                            />
                        </div>
                    </div>
                }
            </Container>
        </>
    )
}