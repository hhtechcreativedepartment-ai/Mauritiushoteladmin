import { ContentContainer } from "@/components/layout/content-container";
import { LoadingState } from "@/components/feedback/states";

export default function AdminLoading() { return <ContentContainer><div className="page-loading"><LoadingState/><LoadingState/><LoadingState/></div></ContentContainer> }
