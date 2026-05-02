import { Layout, Banner, Frame, Button } from '@shared/ui';
import Link from 'next/link';

export default function HomePage() {
  return (
    <Layout>
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
        <Banner 
          title="Network Automation Platform" 
          subtitle="Hệ thống tự động hóa và quản lý mạng thế hệ mới. Triển khai nhanh chóng, bảo mật tuyệt đối và kiểm soát toàn diện." 
          className="mb-16"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <Frame glass>
            <div className="text-4xl mb-4">🚀</div>
            <h3 className="text-xl font-bold mb-2 text-white">Tốc độ siêu tốc</h3>
            <p className="text-gray-400">Triển khai hàng nghìn cấu hình mạng chỉ trong vài giây thay vì nhiều giờ thao tác thủ công, tiết kiệm tối đa thời gian.</p>
          </Frame>
          <Frame glass>
            <div className="text-4xl mb-4">🛡️</div>
            <h3 className="text-xl font-bold mb-2 text-white">Bảo mật chuẩn hóa</h3>
            <p className="text-gray-400">Tự động giám sát và phát hiện cấu hình sai lệch, đảm bảo mọi thiết bị mạng tuân thủ các quy định bảo mật khắt khe nhất.</p>
          </Frame>
          <Frame glass>
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-bold mb-2 text-white">Kiểm soát toàn diện</h3>
            <p className="text-gray-400">Giao diện quản lý tập trung và trực quan giúp bạn nắm bắt toàn bộ trạng thái của hệ thống mạng ở bất cứ đâu.</p>
          </Frame>
        </div>

        <div className="text-center flex items-center justify-center gap-4">
          <Link href="/register">
            <Button variant="primary" className="text-lg px-8 py-4">Bắt đầu miễn phí</Button>
          </Link>
          <Link href="/login">
            <Button variant="secondary" className="text-lg px-8 py-4">Đăng nhập</Button>
          </Link>
        </div>
      </div>
    </Layout>
  );
}
