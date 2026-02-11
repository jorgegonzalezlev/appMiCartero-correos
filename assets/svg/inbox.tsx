import Svg, { Path, type SvgProps } from "react-native-svg";

interface IProps extends SvgProps {}

export const Mailbox = (props: IProps) => {
    return (
        <Svg width="18" height="18" fill="none" viewBox="0 0 18 18" {...props}>
            <Path
                fill="#D61500"
                d="M15 5.25H7.5v4.5H6v-6h4.5v-3h-6v4.5H3c-.825 0-1.5.675-1.5 1.5v9c0 .825.675 1.5 1.5 1.5h12c.825 0 1.5-.675 1.5-1.5v-9c0-.825-.675-1.5-1.5-1.5"
            />
        </Svg>
    );
};